import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [transactions, setTransactions] = useState([]);
  const [name, setName] = useState("");
  const [value, setValue] = useState("");

  const API = "http://127.0.0.1:5000";

  const total = transactions.reduce((sum, t) => sum + t.value, 0);

  const entradas = transactions
    .filter((t) => t.value > 0)
    .reduce((sum, t) => sum + t.value, 0);

  const saidas = transactions
    .filter((t) => t.value < 0)
    .reduce((sum, t) => sum + t.value, 0);

  useEffect(() => {
    fetch(API + "/transactions")
      .then((res) => res.json())
      .then((data) => setTransactions(data));
  }, []);

  const addTransaction = async () => {
    if (!name || !value) return;

    const newTransaction = {
      name: name,
      value: Number(value),
    };

    const response = await fetch(API + "/transactions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newTransaction),
    });

    const data = await response.json();

    setTransactions([...transactions, data]);
    setName("");
    setValue("");
  };

  const deleteTransaction = async (id) => {
    await fetch(API + "/transactions/" + id, {
      method: "DELETE",
    });

    const updated = transactions.filter((t) => t.id !== id);
    setTransactions(updated);
  };

  return (
    <div className="app">
      <div className="container">
        <h1 className="title">Controle Financeiro</h1>

        <div className="summary">
          <div className="card total-card">
            <span className="card-label">Saldo Total</span>
            <h2>R$ {total}</h2>
          </div>

          <div className="card income-card">
            <span className="card-label">Entradas</span>
            <h3>R$ {entradas}</h3>
          </div>

          <div className="card expense-card">
            <span className="card-label">Saídas</span>
            <h3>R$ {Math.abs(saidas)}</h3>
          </div>
        </div>

        <div className="form-card">
          <h2>Nova transação</h2>

          <div className="form">
            <input
              placeholder="Nome da transação"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

            <input
              placeholder="Valor"
              value={value}
              onChange={(e) => setValue(e.target.value)}
            />

            <button onClick={addTransaction}>Adicionar</button>
          </div>
        </div>

        <div className="list-card">
          <h2>Transações</h2>

          {transactions.length === 0 ? (
            <p className="empty">Nenhuma transação cadastrada.</p>
          ) : (
            <div className="transactions">
              {transactions.map((t) => (
                <div className="transaction" key={t.id}>
                  <div>
                    <p className="transaction-name">{t.name}</p>
                    <span
                      className={
                        t.value >= 0
                          ? "transaction-value positive"
                          : "transaction-value negative"
                      }
                    >
                      R$ {t.value}
                    </span>
                  </div>

                  <button
                    className="delete-btn"
                    onClick={() => deleteTransaction(t.id)}
                  >
                    Excluir
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;