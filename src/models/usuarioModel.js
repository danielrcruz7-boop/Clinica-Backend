import { conexao } from "../config/db.js";

export async function listar() {
    const [resultado] = await conexao.query(
        "SELECT id, nome, email, senha, perfil, criando_em FROM usuarios ORDER BY id DESC"
    );
    return resultado;
}
