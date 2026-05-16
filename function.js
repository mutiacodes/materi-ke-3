function loginUser(username, password) {
  if (username === 'admin123' && password === '12345') {
    return 'Login berhasil!';
  } else {
    return 'Username atau password salah.';
  }
}
console.log(loginUser('admin123', '12345'));
console.log(loginUser('admin123', 'salah'));