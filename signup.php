<?php
// signup.php - safely append user to users.json; return JSON for AJAX requests
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
  $isAjax = (!empty($_SERVER['HTTP_X_REQUESTED_WITH']) && strtolower($_SERVER['HTTP_X_REQUESTED_WITH']) === 'xmlhttprequest')
           || (isset($_SERVER['HTTP_ACCEPT']) && strpos($_SERVER['HTTP_ACCEPT'], 'application/json') !== false);

  $username = isset($_POST['username']) ? trim($_POST['username']) : '';
  $password = isset($_POST['password']) ? $_POST['password'] : '';

  if ($username === '' || $password === '') {
    if ($isAjax) {
      http_response_code(400);
      header('Content-Type: application/json');
      echo json_encode(['success' => false, 'message' => 'Username and password are required']);
      exit;
    }
    header('Location: Signup.html?error=missing');
    exit;
  }

  $usersFile = __DIR__ . DIRECTORY_SEPARATOR . 'users.json';
  if (!file_exists($usersFile)) file_put_contents($usersFile, json_encode([], JSON_PRETTY_PRINT));
  $users = json_decode(file_get_contents($usersFile), true);
  if (!is_array($users)) $users = [];

  // check duplicate username
  foreach ($users as $u) {
    if (isset($u['username']) && $u['username'] === $username) {
      if ($isAjax) {
        http_response_code(409);
        header('Content-Type: application/json');
        echo json_encode(['success' => false, 'message' => 'Username already taken']);
        exit;
      }
      header('Location: Signup.html?error=exists');
      exit;
    }
  }

  // store hashed password
  $hash = password_hash($password, PASSWORD_DEFAULT);
  $newUser = ['username' => $username, 'password' => $hash];
  $users[] = $newUser;
  file_put_contents($usersFile, json_encode($users, JSON_PRETTY_PRINT), LOCK_EX);

  if ($isAjax) {
    header('Content-Type: application/json');
    echo json_encode(['success' => true, 'message' => 'Signup successful']);
    exit;
  }

  header('Location: Login.html?signup=success');
  exit;
}
?>
