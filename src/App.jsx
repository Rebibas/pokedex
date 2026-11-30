
import { useState, useEffect } from "react";

function App() {
  const [nome, setNome] = useState("");
  const [busca, setBusca] = useState("");
  const [pokemon, setPokemon] = useState(null);
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState("");
  const [historico, setHistorico] = useState([]);

  useEffect(() => {
    if (!busca) return;

    setCarregando(true);
    setErro("");
    setPokemon(null);

    fetch(`https://pokeapi.co/api/v2/pokemon/${busca}`)
      .then((resposta) => {
        if (!resposta.ok) {
          throw new Error("Pokemon não encontrado");
        }

        return resposta.json();
      })
      .then((dados) => {
        setPokemon(dados);
        setHistorico((anterior) => {
          if (anterior.includes(dados.name)) {
            return anterior;
          }
          return [...anterior, dados.name];
        });
      })
      .catch(() => {
        setErro("Pokemon não encontrado. Tente novamente.");
      })
      .finally(() => {
        setCarregando(false);
      });
  }, [busca]);

  function pesquisar() {
    if (nome.trim() === "") {
      return;
    }

    setBusca(nome.trim().toLowerCase());
  }

  function pesquisarEnter(evento) {
    if (evento.key === "Enter") {
      pesquisar();
    }
  }

  function pokemonAleatorio() {
    const numero = Math.floor(Math.random() * 151) + 1;
    setNome(numero.toString());
    setBusca(numero.toString());
  }

  const container = {
    maxWidth: "500px",
    margin: "40px auto",
    padding: "25px",
    backgroundColor: "#ffffff",
    borderRadius: "15px",
    boxShadow: "0 3px 12px rgba(0,0,0,0.15)",
    textAlign: "center",
    fontFamily: "Arial"
  };

  const botao = {
    backgroundColor: "#805159",
    color: "white",
    border: "none",
    padding: "12px 18px",
    borderRadius: "8px",
    cursor: "pointer",
    margin: "5px"
  };

  return (
    <div style={{
      backgroundColor: "#f5eeee",
      minHeight: "100vh",
      padding: "10px"
    }}>

      <div style={container}>

        <h1 style={{ color: "#805159" }}>
          Minha Pokédex
        </h1>

        <p>Pesquise seu Pokemon favorito!</p>

        <div style={{
          display: "flex",
          gap: "8px",
          justifyContent: "center",
          flexWrap: "wrap"
        }}>

          <input
            type="text"
            value={nome}
            onChange={(evento) => setNome(evento.target.value)}
            onKeyDown={pesquisarEnter}
            placeholder="Digite o nome do Pokémon"
            style={{
              padding: "12px",
              borderRadius: "8px",
              border: "1px solid #ccc",
              flex: "1",
              minWidth: "150px"
            }}
          />

          <button style={botao} onClick={pesquisar}>
            Buscar
          </button>

        </div>

        <button style={botao} onClick={pokemonAleatorio}>
          Pokemon aleatório
        </button>

        {carregando && (
          <p>Carregando Pokemon...</p>
        )}

        {erro && (
          <p style={{ color: "red" }}>
            {erro}
          </p>
        )}

        {pokemon && (
          <div style={{
            marginTop: "25px",
            padding: "20px",
            border: "1px solid #ddd",
            borderRadius: "12px",
            backgroundColor: "#fffafa"
          }}>

            <p style={{ color: "#805159" }}>
              #{pokemon.id}
            </p>

            <h2 style={{ color: "#805159", textTransform: "capitalize" }}>
              {pokemon.name}
            </h2>

            <img
              src={pokemon.sprites.front_default}
              alt={pokemon.name}
              style={{
                width: "160px",
                height: "160px"
              }}
            />

            <p><strong>Tipos:</strong></p>

            {pokemon.types.map((item) => (
              <span key={item.type.name} style={{
                backgroundColor: "#805159",
                color: "white",
                padding: "6px 12px",
                borderRadius: "15px",
                margin: "4px",
                display: "inline-block",
                textTransform: "capitalize"
              }}>
                {item.type.name}
              </span>
            ))}

            <p>
              <strong>Altura:</strong> {pokemon.height / 10} m
            </p>

            <p>
              <strong>Peso:</strong> {pokemon.weight / 10} kg
            </p>

          </div>
        )}

        {historico.length > 0 && (
          <div style={{ marginTop: "25px" }}>
            <h3>Últimos Pokémons pesquisados</h3>

            {historico.map((item, index) => (
              <button
                key={index}
                style={botao}
                onClick={() => {
                  setNome(item);
                  setBusca(item);
                }}
              >
                {item}
              </button>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}

export default App;
