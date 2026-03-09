<?php
// Simple secure uploader for product images and metadata
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
  header('Location: Product.html');
  exit;
}

$name = isset($_POST['name']) ? trim($_POST['name']) : '';
$description = isset($_POST['description']) ? trim($_POST['description']) : '';
$link = isset($_POST['link']) ? trim($_POST['link']) : '';

// Basic validation
if ($name === '' || $description === '') {
  die('Name and description are required. Go back and fill them.');
}

if (!isset($_FILES['image']) || $_FILES['image']['error'] !== UPLOAD_ERR_OK) {
  die('Image upload error.');
}

$maxSize = 5 * 1024 * 1024; // 5MB
if ($_FILES['image']['size'] > $maxSize) {
  die('File too large (max 5MB).');
}

$finfo = new finfo(FILEINFO_MIME_TYPE);
$mime = $finfo->file($_FILES['image']['tmp_name']);
$allowed = [ 'image/jpeg' => 'jpg', 'image/png' => 'png', 'image/gif' => 'gif', 'image/webp' => 'webp' ];
if (!array_key_exists($mime, $allowed)) {
  die('Unsupported image type.');
}

// Use the existing 'uploads' folder (matches older entries in data.json)
$uploadsDir = __DIR__ . DIRECTORY_SEPARATOR . 'uploads';
if (!is_dir($uploadsDir)) {
  mkdir($uploadsDir, 0755, true);
}

// Create a unique filename
$ext = $allowed[$mime];
$base = bin2hex(random_bytes(8));
$filename = $base . '.' . $ext;
$targetPath = $uploadsDir . DIRECTORY_SEPARATOR . $filename;

if (!move_uploaded_file($_FILES['image']['tmp_name'], $targetPath)) {
  die('Failed to move uploaded file.');
}

// Save product entry (use relative path for web)
$dataFile = __DIR__ . DIRECTORY_SEPARATOR . 'data.json';
$data = [];
if (file_exists($dataFile)) {
  $data = json_decode(file_get_contents($dataFile), true) ?: [];
}

$newProduct = [
  'name' => $name,
  'description' => $description,
  'image' => 'uploads/' . $filename,
  'link' => $link
];
$data[] = $newProduct;
file_put_contents($dataFile, json_encode($data, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES));

// If request looks like AJAX/fetch, return JSON of the new product instead of redirecting
$isAjax = false;
if (!empty($_SERVER['HTTP_X_REQUESTED_WITH']) && strtolower($_SERVER['HTTP_X_REQUESTED_WITH']) === 'xmlhttprequest') {
  $isAjax = true;
}
if (!$isAjax && !empty($_SERVER['HTTP_ACCEPT']) && strpos($_SERVER['HTTP_ACCEPT'], 'application/json') !== false) {
  $isAjax = true;
}

if ($isAjax) {
  header('Content-Type: application/json');
  echo json_encode($newProduct);
  exit;
}

// Redirect back to product page for normal form posts
header('Location: Product.html?upload=success');
exit;
?>
