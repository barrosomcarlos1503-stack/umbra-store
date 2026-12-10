// Auth for UMBRA STORE. Uses only the public Supabase publishable key.
const configUrl = new URL('./supabase-config.js', import.meta.url);
const configModule = await import(configUrl.href);
const cfg = configModule.default || window.UMBRA_SUPABASE_CONFIG || {};
let supabase = null;
if (cfg.url && cfg.anonKey) {
  const { createClient } = await import('https://esm.sh/@supabase/supabase-js@2');
  supabase = createClient(cfg.url, cfg.anonKey);
}
const statusNode = document.querySelector('#authStatus');
const say = (text) => { if (statusNode) statusNode.textContent = text; };
if (!supabase && statusNode) say('Falta configurar la URL y la clave pública de Supabase. El formulario ya está preparado, pero el acceso aún no se activa.');
const login = document.querySelector('#loginForm');
if (login) login.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (!supabase) return say('Servicio de cuentas aún no configurado.');
  const email = document.querySelector('#loginEmail').value.trim();
  const password = document.querySelector('#loginPassword').value;
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) return say(error.message);
  location.href = 'cuenta.html';
});
const register = document.querySelector('#registerForm');
if (register) register.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (!supabase) return say('Servicio de cuentas aún no configurado.');
  const name = document.querySelector('#registerName').value.trim();
  const email = document.querySelector('#registerEmail').value.trim();
  const password = document.querySelector('#registerPassword').value;
  const confirm = document.querySelector('#registerConfirm').value;
  if (password !== confirm) return say('Las contraseñas no coinciden.');
  const { data, error } = await supabase.auth.signUp({ email, password, options: { data: { display_name: name }, emailRedirectTo: new URL('cuenta.html', location.href).href } });
  if (error) return say(error.message);
  say(data.session ? 'Cuenta creada. Ya podés iniciar sesión.' : 'Registro iniciado. Revisá tu correo para confirmar la cuenta.');
});
const reset = document.querySelector('#resetPassword');
if (reset) reset.addEventListener('click', async (event) => {
  event.preventDefault();
  if (!supabase) return say('Primero hay que configurar el servicio de cuentas.');
  const email = document.querySelector('#loginEmail').value.trim();
  if (!email) return say('Escribí tu correo primero.');
  const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: new URL('cuenta.html', location.href).href });
  say(error ? error.message : 'Solicitud enviada. Revisá tu correo.');
});
const logout = document.querySelector('#logoutBtn');
const account = document.querySelector('#accountStatus');
if (supabase && account) {
  const { data: { session } } = await supabase.auth.getSession();
  account.textContent = session ? 'Sesión iniciada: ' + (session.user.user_metadata?.display_name || session.user.email) : 'No iniciaste sesión todavía.';
  if (logout) logout.hidden = !session;
}
if (logout && supabase) logout.addEventListener('click', async () => { const { error } = await supabase.auth.signOut(); if (!error) location.reload(); });
