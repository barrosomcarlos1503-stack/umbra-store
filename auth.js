// UMBRA STORE authentication. Supabase persists browser sessions in localStorage.
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.89.0";
const cfg = window.UMBRA_SUPABASE_CONFIG || {};
const statusNode = document.querySelector("#authStatus");
const accountNode = document.querySelector("#accountStatus");
const say = (message) => { if (statusNode) statusNode.textContent = message; };
if (!cfg.url || !cfg.anonKey) {
  say("El servicio de cuentas no está configurado.");
} else {
  const supabase = createClient(cfg.url, cfg.anonKey, {
    auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true, storage: window.localStorage }
  });
  const logout = document.querySelector("#logoutBtn");
  const showSession = (session) => {
    if (accountNode) accountNode.textContent = session ? "Sesión iniciada: " + (session.user.user_metadata?.display_name || session.user.email) : "No iniciaste sesión todavía.";
    if (logout) logout.hidden = !session;
  };
  const { data: initial, error: sessionError } = await supabase.auth.getSession();
  if (sessionError) say("No pudimos recuperar tu sesión. " + sessionError.message);
  showSession(initial?.session || null);
  supabase.auth.onAuthStateChange((_event, session) => showSession(session));
  const login = document.querySelector("#loginForm");
  if (login) login.addEventListener("submit", async (event) => {
    event.preventDefault();
    const button = login.querySelector('button[type="submit"]');
    if (button) button.disabled = true;
    say("Comprobando tus datos…");
    try {
      const email = document.querySelector("#loginEmail").value.trim();
      const password = document.querySelector("#loginPassword").value;
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) return say(error.message);
      say("Sesión iniciada. Redirigiendo…");
      location.href = "cuenta.html";
    } catch (error) { say("No se pudo conectar. Revisá tu conexión e intentá otra vez."); }
    finally { if (button) button.disabled = false; }
  });
  const register = document.querySelector("#registerForm");
  if (register) register.addEventListener("submit", async (event) => {
    event.preventDefault();
    const button = register.querySelector('button[type="submit"]');
    if (button) button.disabled = true;
    try {
      const name = document.querySelector("#registerName").value.trim();
      const email = document.querySelector("#registerEmail").value.trim();
      const password = document.querySelector("#registerPassword").value;
      const confirm = document.querySelector("#registerConfirm").value;
      if (password !== confirm) return say("Las contraseñas no coinciden.");
      if (password.length < 8) return say("La contraseña debe tener al menos 8 caracteres.");
      say("Creando tu cuenta…");
      const { data, error } = await supabase.auth.signUp({ email, password, options: { data: { display_name: name }, emailRedirectTo: "https://barrosomcarlos1503-stack.github.io/umbra-store/cuenta.html" } });
      if (error) return say(error.message);
      say(data.session ? "Cuenta creada. Tu sesión ya está iniciada." : "Cuenta creada. Revisá tu correo para confirmar la dirección antes de iniciar sesión.");
      if (data.session) setTimeout(() => location.href = "cuenta.html", 900);
    } catch (error) { say("No se pudo completar el registro. Intentá de nuevo."); }
    finally { if (button) button.disabled = false; }
  });
  const reset = document.querySelector("#resetPassword");
  if (reset) reset.addEventListener("click", async (event) => {
    event.preventDefault();
    const email = document.querySelector("#loginEmail").value.trim();
    if (!email) return say("Escribí tu correo electrónico primero.");
    const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: "https://barrosomcarlos1503-stack.github.io/umbra-store/cuenta.html" });
    say(error ? error.message : "Si el correo está registrado, recibirás un enlace para recuperar el acceso.");
  });
  if (logout) logout.addEventListener("click", async () => {
    const { error } = await supabase.auth.signOut();
    if (error) say(error.message); else location.href = "login.html";
  });
}
