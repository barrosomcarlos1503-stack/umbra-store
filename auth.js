import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
const cfg = window.UMBRA_SUPABASE_CONFIG || {};
const configured = Boolean(cfg.url && cfg.anonKey);
const supabase = configured ? createClient(cfg.url, cfg.anonKey) : null;
const status = document.querySelector("#authStatus");
const say = (message) => { if (status) status.textContent = message; };
if (!configured) say("Falta conectar el proyecto seguro de cuentas. El registro y el acceso se activarán al configurar Supabase.");
const loginForm = document.querySelector("#loginForm");
if (loginForm) loginForm.addEventListener("submit", async (e) => {
 e.preventDefault(); if (!supabase) return say("Autenticación aún no configurada. No uses tu contraseña real hasta que se conecte el servicio.");
 const email = document.querySelector("#loginEmail").value.trim(); const password = document.querySelector("#loginPassword").value;
 const { error } = await supabase.auth.signInWithPassword({ email, password });
 if (error) return say(error.message); location.href = "cuenta.html";
});
const registerForm = document.querySelector("#registerForm");
if (registerForm) registerForm.addEventListener("submit", async (e) => {
 e.preventDefault(); if (!supabase) return say("Autenticación aún no configurada. No uses tu contraseña real hasta que se conecte el servicio.");
 const name = document.querySelector("#registerName").value.trim(); const email = document.querySelector("#registerEmail").value.trim();
 const password = document.querySelector("#registerPassword").value; const confirm = document.querySelector("#registerConfirm").value;
 if (password !== confirm) return say("Las contraseñas no coinciden.");
 const { data, error } = await supabase.auth.signUp({ email, password, options: { data: { display_name: name } } });
 if (error) return say(error.message);
 say(data.session ? "Cuenta creada. Ya podés iniciar sesión." : "Registro enviado. Revisá tu correo para confirmar la cuenta.");
});
const reset = document.querySelector("#resetPassword");
if (reset) reset.addEventListener("click", async (e) => {
 e.preventDefault(); if (!supabase) return say("Primero hay que conectar Supabase.");
 const email = document.querySelector("#loginEmail").value.trim(); if (!email) return say("Escribí tu correo y volvé a tocar «Olvidé mi contraseña».");
 const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: location.origin + location.pathname.replace("login.html", "cuenta.html") });
 say(error ? error.message : "Te enviamos un enlace de recuperación si el correo está registrado.");
});
const logout = document.querySelector("#logoutBtn");
if (logout) logout.addEventListener("click", async () => { if (supabase) { await supabase.auth.signOut(); location.reload(); } });
const accountStatus = document.querySelector("#accountStatus");
if (supabase && accountStatus) supabase.auth.getSession().then(({ data }) => {
 if (data.session) { accountStatus.textContent = "Sesión iniciada como " + (data.session.user.user_metadata?.display_name || data.session.user.email); if (logout) logout.hidden = false; }
});
