<?php
/**
 * Kaleido Architects — enquiry handler.
 *
 * Receives the consultation form as JSON, validates it, blocks spam
 * (honeypot + minimum fill time + per-IP rate limit), stores every enquiry
 * in a CSV file and emails it to the studio.
 *
 * Works on standard PHP hosting (PHP 7.4+). Configure the constants below.
 */

const RECIPIENT       = 'designs@kaleidoarchitects.com';
// Must be an address on the hosting domain, or many hosts will reject the mail.
const FROM_ADDRESS    = 'website@kaleidoarchitects.com';
const SUBJECT_PREFIX  = 'New website enquiry';
const RATE_LIMIT      = 5;     // enquiries per IP ...
const RATE_WINDOW     = 3600;  // ... per this many seconds
const MIN_FILL_MS     = 3000;  // faster than this is treated as a bot
const DATA_DIR        = __DIR__ . '/data';
// Comma-separated list of extra allowed origins (the site's own origin is always allowed).
const ALLOWED_ORIGINS = 'https://kaleidoarchitects.com,https://www.kaleidoarchitects.com';

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('Cache-Control: no-store');

function respond(int $code, array $body): void {
    http_response_code($code);
    echo json_encode($body);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    respond(405, ['ok' => false, 'message' => 'Method not allowed.']);
}

// Same-origin check (browsers always send Origin on cross-site POSTs).
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origin !== '') {
    $self    = (isset($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off' ? 'https://' : 'http://') . ($_SERVER['HTTP_HOST'] ?? '');
    $allowed = array_merge([$self], array_map('trim', explode(',', ALLOWED_ORIGINS)));
    if (!in_array($origin, $allowed, true)) {
        respond(403, ['ok' => false, 'message' => 'Origin not allowed.']);
    }
}

$raw = file_get_contents('php://input', false, null, 0, 20000);
$in  = json_decode($raw ?: '', true);
if (!is_array($in)) {
    respond(400, ['ok' => false, 'message' => 'Invalid request.']);
}

$clean = static function ($v, int $max = 200): string {
    $v = is_scalar($v) ? (string) $v : '';
    $v = trim(preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/u', '', $v));
    return mb_substr($v, 0, $max);
};

// Spam traps: pretend success so bots learn nothing.
if ($clean($in['website'] ?? '') !== '' || (int) ($in['elapsed'] ?? 0) < MIN_FILL_MS) {
    respond(200, ['ok' => true]);
}

$f = [
    'name'        => $clean($in['name'] ?? '', 120),
    'phone'       => $clean($in['phone'] ?? '', 30),
    'email'       => $clean($in['email'] ?? '', 160),
    'projectType' => $clean($in['projectType'] ?? '', 40),
    'location'    => $clean($in['location'] ?? '', 160),
    'area'        => $clean($in['area'] ?? '', 30),
    'budget'      => $clean($in['budget'] ?? '', 60),
    'date'        => $clean($in['date'] ?? '', 10),
    'message'     => $clean($in['message'] ?? '', 2000),
];

$errors = [];
if (mb_strlen($f['name']) < 2) $errors[] = 'name';
$digits = preg_replace('/\D/', '', $f['phone']);
if (!preg_match('/^\+?[\d\s()-]+$/', $f['phone']) || strlen($digits) < 10 || strlen($digits) > 15) $errors[] = 'phone';
if (!filter_var($f['email'], FILTER_VALIDATE_EMAIL)) $errors[] = 'email';
if (!in_array($f['projectType'], ['Residential', 'Commercial', 'Office', 'Architecture', 'Other'], true)) $errors[] = 'project type';
if (mb_strlen($f['location']) < 2) $errors[] = 'location';
if ($f['date'] !== '' && !preg_match('/^\d{4}-\d{2}-\d{2}$/', $f['date'])) $errors[] = 'date';
if ($errors) {
    respond(422, ['ok' => false, 'message' => 'Please check: ' . implode(', ', $errors) . '.']);
}

if (!is_dir(DATA_DIR) && !mkdir(DATA_DIR, 0750, true)) {
    respond(500, ['ok' => false, 'message' => 'Server storage unavailable.']);
}

// Rate limit per hashed IP.
$ipHash   = hash('sha256', ($_SERVER['REMOTE_ADDR'] ?? '') . __FILE__);
$rateFile = DATA_DIR . '/rate.json';
$fh = fopen($rateFile, 'c+');
if ($fh && flock($fh, LOCK_EX)) {
    $rates = json_decode(stream_get_contents($fh) ?: '{}', true) ?: [];
    $now   = time();
    foreach ($rates as $k => $times) {
        $rates[$k] = array_values(array_filter($times, static fn ($t) => $t > $now - RATE_WINDOW));
        if (!$rates[$k]) unset($rates[$k]);
    }
    if (count($rates[$ipHash] ?? []) >= RATE_LIMIT) {
        flock($fh, LOCK_UN);
        fclose($fh);
        respond(429, ['ok' => false, 'message' => 'Too many enquiries from this connection. Please call us instead.']);
    }
    $rates[$ipHash][] = $now;
    ftruncate($fh, 0);
    rewind($fh);
    fwrite($fh, json_encode($rates));
    flock($fh, LOCK_UN);
    fclose($fh);
}

// Store (CSV, formula-injection safe).
$csvSafe = static fn (string $v): string => preg_match('/^[=+\-@\t\r]/', $v) ? "'" . $v : $v;
$csvFile = DATA_DIR . '/enquiries.csv';
$isNew   = !file_exists($csvFile);
$out     = fopen($csvFile, 'a');
$stored  = false;
if ($out && flock($out, LOCK_EX)) {
    if ($isNew) {
        fputcsv($out, ['Received', 'Name', 'Phone', 'Email', 'Project type', 'Location', 'Area (sq ft)', 'Budget', 'Preferred date', 'Description']);
    }
    $stored = fputcsv($out, array_map($csvSafe, array_merge([date('Y-m-d H:i:s')], array_values($f)))) !== false;
    flock($out, LOCK_UN);
    fclose($out);
}

// Email the studio.
$labels = [
    'name' => 'Name', 'phone' => 'Phone', 'email' => 'Email', 'projectType' => 'Project type',
    'location' => 'Property location', 'area' => 'Approx. area (sq ft)', 'budget' => 'Estimated budget',
    'date' => 'Preferred consultation date', 'message' => 'Project description',
];
$body = "A new consultation request was submitted on the website.\n\n";
foreach ($labels as $k => $label) {
    $body .= str_pad($label . ':', 30) . ($f[$k] !== '' ? $f[$k] : '—') . "\n";
}
$body .= "\nSubmitted: " . date('j M Y, g:i a') . "\n";

$subject = SUBJECT_PREFIX . ' — ' . $f['projectType'] . ' — ' . preg_replace('/[\r\n]+/', ' ', $f['name']);
$headers = [
    'From: Kaleido Website <' . FROM_ADDRESS . '>',
    'Reply-To: ' . $f['email'],
    'Content-Type: text/plain; charset=UTF-8',
    'X-Mailer: PHP/' . PHP_VERSION,
];
$mailed = @mail(RECIPIENT, '=?UTF-8?B?' . base64_encode($subject) . '?=', $body, implode("\r\n", $headers));

if (!$mailed && !$stored) {
    respond(500, ['ok' => false, 'message' => 'Could not deliver your enquiry.']);
}
respond(200, ['ok' => true]);
