import { createClient } from "@supabase/supabase-js";

export const supabaseUrl = "https://xqtgjzwfmzdmmrwjrvkq.supabase.co";
const supabaseKey = "sb_publishable_Z9KtHXed8Oz5N2r93jJf5A_9nobwJgp";
const supabase = createClient(supabaseUrl, supabaseKey);

export default supabase;
