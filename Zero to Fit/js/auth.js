/* Authentication - localStorage based */
const USERS_KEY = 'ztf_users';
function getUsers(){ return JSON.parse(localStorage.getItem(USERS_KEY) || '[]'); }
function saveUsers(u){ localStorage.setItem(USERS_KEY, JSON.stringify(u)); }
function signup(name, email, password, confirm){
  if (!name || !email || !password) return { ok:false, msg:'All fields are required' };
  if (!/^\S+@\S+\.\S+$/.test(email)) return { ok:false, msg:'Invalid email format' };
  if (password.length < 6) return { ok:false, msg:'Password must be at least 6 characters' };
  if (password !== confirm) return { ok:false, msg:'Passwords do not match' };
  const users = getUsers();
  if (users.find(u => u.email === email)) return { ok:false, msg:'Email already registered' };
  const user = { id: Date.now(), name, email, password, joined: new Date().toISOString(), savedWorkouts: [], streak: 0, calories: 0 };
  users.push(user); saveUsers(users);
  localStorage.setItem('currentUser', JSON.stringify(user));
  return { ok:true, user };
}
function login(email, password){
  // Admin
  if (email === 'admin@zerotofit.com' && password === 'admin123') {
    const admin = { id:'admin', name:'Admin', email, role:'admin' };
    localStorage.setItem('currentUser', JSON.stringify(admin));
    return { ok:true, user:admin };
  }
  const users = getUsers();
  const user = users.find(u => u.email === email && u.password === password);
  if (!user) return { ok:false, msg:'Invalid email or password' };
  localStorage.setItem('currentUser', JSON.stringify(user));
  return { ok:true, user };
}