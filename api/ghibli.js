export async function fetchGhibliMovies() {
    const res = await fetch('https://ghibliapi.vercel.app/films');
    if (!res.ok) throw new Error('Network response not ok');
    const data = await res.json();
    return data; // array of movie objects
}

export async function fetchGhibliMovieById(id) {
    const res = await fetch(`https://ghibliapi.vercel.app/films/${id}`);
    if (!res.ok) throw new Error('Network response not ok');
    return await res.json();
}
