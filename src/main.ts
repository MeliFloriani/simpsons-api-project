// INTERFACES
export interface SimpsonCharacter {
    id: number;
    name: string;
    portrait_path: string;
    phrases: string[];
}

export interface IResponseApi {
    count: number;
    next: string | null;
    prev: string | null;
    pages: number;
    results: SimpsonCharacter[];
}

// CONSTANTES DEL PROYECTO

// URL base de la API
export const API_URL: string = "https://thesimpsonsapi.com/api/characters";

// Elementos del DOM
export const btnLoadCharacters = document.getElementById("new-character-btn") as HTMLButtonElement;
export const charactersContainer = document.getElementById("characters-container") as HTMLDivElement;
export const loadingSection = document.getElementById("loading") as HTMLDivElement;
export const errorDiv = document.getElementById("error-message") as HTMLDivElement;
export const inputCharacterCount = document.getElementById("character-count") as HTMLInputElement;

// FUNCIONES

//Mostrar loading
export function showLoading(): void {
    loadingSection.style.display = "block";
    errorDiv.style.display = "none";
}
//Ocultar loading
export function hideLoading(): void {
    loadingSection.style.display = "none";
}

// Mostrar error
export function showError(message: string): void {
    errorDiv.style.display = "block";
    errorDiv.textContent = message;

    // Ocultar después de 5 segundos
    setTimeout(() => {
        errorDiv.style.display = "none";
    }, 5000);
}

//Crear personajes
export function createCharacterCard(character: SimpsonCharacter): HTMLElement {
    const card = document.createElement("div");
    card.classList.add("character-card");

    const imageUrl = "https://cdn.thesimpsonsapi.com/500" + character.portrait_path;

    card.innerHTML = `
        <img src="${imageUrl}" alt="${character.name}">
        <h3>${character.name}</h3>
        <p>${character.phrases[0] ?? "Sin frase disponible"}</p>
    `;

    return card;
}

//Render personajes
export const renderCharacters = (characters: SimpsonCharacter[]): void => {
    charactersContainer.innerHTML = ""; // limpiar tarjetas previas

    characters.forEach(character => {
        const card = createCharacterCard(character);
        charactersContainer.appendChild(card);
    });
};

//Fetch de personajes 
export const fetchCharacters = async (limit?: number): Promise<void> => {
    try {
        showLoading();

        const url = limit 
            ? `${API_URL}?limit=${limit}` 
            : API_URL;

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("Error en la respuesta del servidor");
        }

        const data: IResponseApi = await response.json();

        if (!Array.isArray(data.results) || data.results.length === 0) {
            throw new Error("La API no devolvió personajes válidos");
        }


        renderCharacters(data.results);

    } catch (error) {
        console.error(error);
        showError("No se pudieron cargar los personajes. Intenta nuevamente.");
    } finally {
        hideLoading();
    }
};


// Eventos
document.addEventListener("DOMContentLoaded", () => {

    // No cargamos personajes al iniciar (según la UI que debe tener)
    
    btnLoadCharacters.addEventListener("click", () => {
        const value = Number(inputCharacterCount.value);
        fetchCharacters(!isNaN(value) && value > 0 ? value : undefined);
    });
});




