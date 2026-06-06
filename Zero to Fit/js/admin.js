/* Admin panel logic */
function adminGuard(){
  const u = JSON.parse(localStorage.getItem('currentUser') || 'null');
  if (!u || u.role !== 'admin') {
    document.body.innerHTML = '<div class="auth-wrap"><div class="auth-box text-center"><h3>Access Denied</h3><p class="text-soft">Login as admin.<br>admin@zerotofit.com / admin123</p><a class="btn-neon mt-3" href="login.html">Login</a></div></div>';
    return false;
  }
  return true;
}
function loadUsers(){
  const users = JSON.parse(localStorage.getItem('ztf_users') || '[]');
  const tbody = document.getElementById('usersTable');
  if (!tbody) return;
  tbody.innerHTML = users.map(u => `
    <tr>
      <td>${u.id}</td><td>${u.name}</td><td>${u.email}</td>
      <td>${new Date(u.joined).toLocaleDateString()}</td>
      <td><button class="btn-ghost" style="padding:.3rem .8rem;font-size:.75rem" onclick="deleteUser(${u.id})">Delete</button></td>
    </tr>`).join('') || '<tr><td colspan="5" class="text-center text-soft">No users yet.</td></tr>';
  const c = document.getElementById('statUsers'); if (c) c.textContent = users.length;
}
function deleteUser(id){
  let u = JSON.parse(localStorage.getItem('ztf_users') || '[]');
  u = u.filter(x => x.id !== id);
  localStorage.setItem('ztf_users', JSON.stringify(u));
  loadUsers(); toast('User deleted');
}
function loadMessages(){
  const msgs = JSON.parse(localStorage.getItem('ztf_messages') || '[]');
  const tbody = document.getElementById('msgTable');
  if (!tbody) return;
  tbody.innerHTML = msgs.map((m,i) => `<tr><td>${i+1}</td><td>${m.name}</td><td>${m.email}</td><td>${m.message}</td><td>${new Date(m.date).toLocaleDateString()}</td></tr>`).join('')
    || '<tr><td colspan="5" class="text-center text-soft">No messages.</td></tr>';
  const c = document.getElementById('statMsgs'); if (c) c.textContent = msgs.length;
}
