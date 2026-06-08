import { Octokit, App } from "https://esm.sh/octokit?dts";
import { ENV } from "./config.js";

const octokit = new Octokit({
    auth: ENV.ACCESS_TOKEN
});

const button = document.getElementById('submit-button');
const loader = document.getElementById('loading');
const content = document.getElementById('user-content')

function viewUserData(data) {
    const img = document.getElementById('avatar');
    const name = document.getElementById('user-name');
    const createdAt = document.getElementById('user-created-at');
    const contentBox = document.getElementById('user-content');

    img.src = data.avatar_url;
    name.textContent = data.name;
    createdAt.textContent = data.created_at;
    contentBox.style.display = "flex";
}

async function requestUser() {
    const input = document.getElementById('input-name-user');
    const nameuser = input.value;
    loader.style.display = 'block';
    content.style.display = 'none';
    button.disabled = true;

    try {
        const response = await octokit.request('GET /users/{username}', {
            username: nameuser,
            headers: {
                'X-GitHub-Api-Version': '2026-03-10'
            }
        })

        if(response.status != 200) {
            throw new Error(`Erro HTTP: ${response.status}`);
        }

        const data = await response.data;
        viewUserData(data);
        
        content.style.display = 'flex';
    } catch (erro) {
        console.log(`Falha ao buscar dados: ${erro.message}`);
        content.style.display = 'flex';
    } finally {
        loader.style.display = 'none';
        button.disabled = false;
    }
}

button.addEventListener("click", requestUser, false);