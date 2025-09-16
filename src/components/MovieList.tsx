import { useEffect, useState } from "react";
import { getMovies, Movie } from "../service/ghibliService";

const MovieList = () => {
    const [movies, setMovies] = useState<Movie[]>([]);
    const [loading, setLoading] = useState(true);
    const [expanded, setExpanded] = useState<{ [key: string]: boolean }>({});

    useEffect(() => {
        getMovies()
            .then((data) => {
                const filteredData = data.map((movie) => ({
                    id: movie.id,
                    title: movie.title,
                    director: movie.director,
                    release_date: movie.release_date,
                    description: movie.description,
                }));
                console.log(JSON.stringify(filteredData, null, 2));

                setMovies(data.slice(0, 20));
            })
            .catch((err) => console.error("Error cargando películas:", err))
            .finally(() => setLoading(false));
    }, []);

    if (loading)
        return <p style={{ fontSize: "18px", textAlign: "center" }}>🎬 Cargando películas...</p>;

    const toggleDescription = (id: string) => {
        setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));
    };

    return (
        <div style={{ padding: "20px" }}>
            {/* Título principal estilizado */}
            <h1
                style={{
                    textAlign: "center",
                    marginBottom: "40px",
                    fontFamily: "'Roboto', sans-serif",
                    fontSize: "36px",
                    fontWeight: "700",
                    color: "#1976d2",
                    textShadow: "2px 2px 4px rgba(0,0,0,0.2)",
                }}
            >
                Catálogo de Películas Studio Ghibli
            </h1>

            <div
                style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
                    gap: "20px",
                }}
            >
                {movies.map((m) => (
                    <div
                        key={m.id}
                        style={{
                            borderRadius: "12px",
                            overflow: "hidden",
                            boxShadow: "0 4px 8px rgba(0,0,0,0.2)",
                            transition: "transform 0.3s, box-shadow 0.3s",
                            backgroundColor: "#fff",
                            display: "flex",
                            flexDirection: "column",
                            cursor: "pointer",
                        }}
                        onMouseEnter={(e) => {
                            const target = e.currentTarget;
                            target.style.transform = "translateY(-5px)";
                            target.style.boxShadow = "0 8px 16px rgba(0,0,0,0.3)";
                        }}
                        onMouseLeave={(e) => {
                            const target = e.currentTarget;
                            target.style.transform = "translateY(0)";
                            target.style.boxShadow = "0 4px 8px rgba(0,0,0,0.2)";
                        }}
                    >
                        <img
                            src={m.movie_banner}
                            alt={m.title}
                            style={{ width: "100%", height: "150px", objectFit: "cover" }}
                        />
                        <div style={{ padding: "15px", flex: "1", display: "flex", flexDirection: "column" }}>
                            {/* Título de la película estilizado */}
                            <h3
                                style={{
                                    margin: "0 0 10px 0",
                                    fontSize: "20px",
                                    color: "#1976d2",
                                    fontWeight: 600,
                                    textShadow: "1px 1px 2px rgba(0,0,0,0.2)",
                                    fontFamily: "'Roboto', sans-serif",
                                }}
                            >
                                {m.title}
                            </h3>

                            <p style={{ margin: "0 0 5px 0", color: "#555", fontSize: "14px" }}>
                                <b>Director:</b> {m.director}
                            </p>
                            <p style={{ margin: "0 0 10px 0", color: "#555", fontSize: "14px" }}>
                                <b>Año:</b> {m.release_date}
                            </p>
                            <p style={{ color: "#666", fontSize: "13px", flexGrow: 1 }}>
                                {expanded[m.id] ? m.description : m.description.slice(0, 100) + "..."}
                            </p>
                            <button
                                style={{
                                    marginTop: "10px",
                                    padding: "8px 12px",
                                    border: "none",
                                    borderRadius: "6px",
                                    backgroundColor: "#1976d2",
                                    color: "#fff",
                                    cursor: "pointer",
                                    fontSize: "14px",
                                    transition: "background-color 0.3s",
                                }}
                                onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#1565c0")}
                                onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#1976d2")}
                                onClick={() => toggleDescription(m.id)}
                            >
                                {expanded[m.id] ? "Ver menos" : "Ver más"}
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default MovieList;
