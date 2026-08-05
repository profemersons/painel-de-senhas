// =====================================================
// PAINEL DE ATENDIMENTO v2
// CONFIGURAÇÃO SUPABASE
// =====================================================


const SUPABASE_URL =
"https://iinyjrycgfnwxymfbrmq.supabase.co";


const SUPABASE_ANON_KEY =
"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImlpbnlqcnljZ2Zud3h5bWZicm1xIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODU3ODUxMzYsImV4cCI6MjEwMTM2MTEzNn0.gYPyxzugwAq88wzgQuujT1mMKj5nEzEOP7n_uqB3euI";


// Cliente Supabase

const supabaseClient =
supabase.createClient(
    SUPABASE_URL,
    SUPABASE_ANON_KEY
);



// =====================================================
// FUNÇÕES AUXILIARES
// =====================================================


async function rpc(nome, parametros = {}) {

    const { data, error } =
        await supabaseClient.rpc(
            nome,
            parametros
        );


    if (error) {

        console.error(
            "Erro RPC:",
            nome,
            error
        );

        throw error;

    }


    return data;

}



// Buscar eventos ativos

async function getEventos() {


    const { data, error } =
        await supabaseClient

        .from("events")

        .select("*")

        .eq(
            "status",
            "active"
        )

        .order(
            "created_at",
            {
                ascending:false
            }
        );


    if(error)
        throw error;


    return data;

}



// Buscar postos de um evento

async function getPostos(eventId){


    const {data,error}=

    await supabaseClient

    .from("event_desks")

    .select("*")

    .eq(
        "event_id",
        eventId
    )

    .eq(
        "active",
        true
    )

    .order(
        "code"
    );


    if(error)
        throw error;


    return data;

}



// Buscar painel atual

async function getPainel(eventId){


    const {data,error}=

    await supabaseClient

    .from("panel_state")

    .select(`

        *,

        calls(*)

    `)

    .eq(
        "event_id",
        eventId
    )

    .single();



    if(error && error.code !== "PGRST116")

        throw error;



    return data;

}