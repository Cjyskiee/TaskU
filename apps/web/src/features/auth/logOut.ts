import { supabase } from "../../lib/supabase";

export async function logOut() {
    const { error } = await supabase.auth.signOut();

    if(error){
        throw error;
    }

}