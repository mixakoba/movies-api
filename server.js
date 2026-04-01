const express = require('express');
const app = express();
const port = 8080;

app.use(express.json());

let movies = [
    { id: 1, title: "Inception", director: "Christopher Nolan", year: 2010 },
    { id: 2, title: "The Matrix", director: "Lana Wachowski, Lilly Wachowski", year: 1999 },
    { id: 3, title: "Interstellar", director: "Christopher Nolan", year: 2014 }
];

app.get('/movies', (req, res) => {
    const { year } = req.query;

    if (year) {
        const filteredMovies = movies.filter(movie => movie.year == year);
        return res.status(200).json(filteredMovies);
    }

    res.status(200).json(movies);
});

app.get('/movies/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const movie = movies.find(m => m.id === id);

    if (!movie) {
        return res.status(404).json({ message: "ფილმი ვერ მოიძებნა" });
    }

    res.status(200).json(movie);
});

app.post('/movies', (req, res) => {
    const { title, director, year } = req.body;

    if (!title || !director || year === undefined) {
        return res.status(400).json({
            message: "გთხოვთ, შეავსოთ ყველა ველი: title, director, year"
        });
    }

    if (typeof year !== 'number') {
        return res.status(400).json({
            message: "year უნდა იყოს რიცხვი"
        });
    }

    const newMovie = {
        id: movies.length ? movies[movies.length - 1].id + 1 : 1,
        title,
        director,
        year
    };
    movies.push(newMovie);
    res.status(201).json(newMovie);
});


app.patch('/movies/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const movie = movies.find(m => m.id === id);

    if (!movie) {
        return res.status(404).json({ message: "ფილმი ვერ მოიძებნა" });
    }

    const { title, director, year } = req.body;

    if (title) movie.title = title;
    if (director) movie.director = director;
    if (year !== undefined) {
        if (typeof year !== 'number') {
            return res.status(400).json({ message: "year უნდა იყოს რიცხვი" });
        }
        movie.year = year;
    }
    res.status(200).json(movie);
});


app.delete('/movies/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = movies.findIndex(m => m.id === id);

    if (index === -1) {
        return res.status(404).json({ message: "ფილმი ვერ მოიძებნა" });
    }

    movies.splice(index,1);
    res.status(200).json({ message: "ფილმი წარმატებით წაიშალა" });
});


app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
});