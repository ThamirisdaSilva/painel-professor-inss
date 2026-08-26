import test from "node:test";
import assert from "node:assert/strict";
import { createPortalServer } from "../server.mjs";

let server;
let baseUrl;

test.before(async () => {
  server = createPortalServer();
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const address = server.address();
  baseUrl = `http://127.0.0.1:${address.port}`;
});

test.after(async () => {
  await new Promise((resolve) => server.close(resolve));
});

async function login(username, password) {
  const response = await fetch(`${baseUrl}/api/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password })
  });
  assert.equal(response.status, 200);
  return (await response.json()).token;
}

test("serviço informa que está disponível", async () => {
  const response = await fetch(`${baseUrl}/api/saude`);
  assert.equal(response.status, 200);
});

test("consulta sem sessão recebe 401", async () => {
  const response = await fetch(`${baseUrl}/api/pedidos/1001`);
  assert.equal(response.status, 401);
});

test("Celina pode consultar o pedido 1001", async () => {
  const token = await login("celina", "celina123");
  const response = await fetch(`${baseUrl}/api/pedidos/1001`, { headers: { Authorization: `Bearer ${token}` } });
  const body = await response.json();
  assert.equal(response.status, 200);
  assert.equal(body.pedido.numero, "1001");
  assert.equal(body.pedido.responsavel, undefined);
});

test("Paulo não pode visualizar o pedido 1001", async () => {
  const token = await login("paulo", "paulo123");
  const response = await fetch(`${baseUrl}/api/pedidos/1001`, { headers: { Authorization: `Bearer ${token}` } });
  assert.equal(response.status, 404);
});

test("cenário didático aceita 6 anexos para que a turma encontre o defeito", async () => {
  const token = await login("celina", "celina123");
  const anexos = Array.from({ length: 6 }, (_, index) => ({ nome: `${index + 1}.pdf` }));
  const response = await fetch(`${baseUrl}/api/pedidos/1001/anexos`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify({ anexos })
  });
  assert.equal(response.status, 201);
});

test("frontend principal é servido", async () => {
  const response = await fetch(`${baseUrl}/`);
  assert.equal(response.status, 200);
  assert.match(await response.text(), /Portal de Pedidos/);
});
