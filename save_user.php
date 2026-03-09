<?php
// save_user.php - login endpoint with JSON support for AJAX and redirect fallback
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
  $isAjax = (!empty($_SERVER['HTTP_X_REQUESTED_WITH']) && strtolower($_SERVER['HTTP_X_REQUESTED_WITH']) === 'xmlhttprequest')
           || (isset($_SERVER['HTTP_ACCEPT']) && strpos($_SERVER['HTTP_ACCEPT'], 'application/json') !== false);

  $username = isset($_POST['username']) ? trim($_POST['username']) : '';
  $password = isset($_POST['password']) ? $_POST['password'] : '';

  if ($username === '' || $password === '') {
    if ($isAjax) {
      http_response_code(400);
      header('Content-Type: application/json');
      echo json_encode(['success' => false, 'message' => 'Missing username or password']);
      exit;
    }
    header('Location: Login.html?error=missing');
    exit;
  }

  $usersFile = __DIR__ . DIRECTORY_SEPARATOR . 'users.json';
  if (!file_exists($usersFile)) {
    if ($isAjax) { header('Content-Type: application/json'); echo json_encode(['success' => false, 'message' => 'No users registered']); exit; }
    header('Location: Login.html?error=nouser'); exit;
  }

  $users = json_decode(file_get_contents($usersFile), true);
  if (!is_array($users)) $users = [];

  foreach ($users as $user) {
    if (isset($user['username']) && $user['username'] === $username) {
      // verify password hash if available
      if (isset($user['password']) && password_verify($password, $user['password'])) {
        if ($isAjax) { header('Content-Type: application/json'); echo json_encode(['success' => true, 'message' => 'Login successful']); exit; }
        header('Location: MainPage.html'); exit;
      }
      break;
    }
  }

  if ($isAjax) {
    http_response_code(401);
    header('Content-Type: application/json');
    echo json_encode(['success' => false, 'message' => 'Invalid username or password']);
    exit;
  }
  header('Location: Login.html?error=invalid');
  exit;
}
?>
