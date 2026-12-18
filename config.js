/**
 * Configuración pública de conexión a Supabase para el CRM de Niebla Alta.
 *
 * Dónde copiar estos valores en Supabase:
 * 1. Abra su proyecto en https://supabase.com/dashboard
 * 2. Vaya a Project Settings (Configuración del proyecto) -> API
 * 3. Copie "Project URL" en SUPABASE_URL
 * 4. Copie la clave pública "anon" / "publishable" en SUPABASE_ANON_KEY
 *
 * ADVERTENCIA DE SEGURIDAD:
 * Nunca coloque aquí la clave "secret" ni la clave "service_role".
 * Este archivo se ejecuta en el navegador; usar una clave privada expondría
 * el control total de su base de datos.
 */
window.NIEBLA_CONFIG = {
  SUPABASE_URL: 'https://ssjirpogrwtdvzeyjyxp.supabase.co/rest/v1/',
  SUPABASE_ANON_KEY: 'sb_publishable_7-1d63gEiDdtAc7GeLDfUA_uWuOn_82',
};
