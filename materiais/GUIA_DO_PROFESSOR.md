# Guia reservado ao professor

## Linha da história

O Portal de Pedidos será apresentado no dia seguinte. A turma deve decidir se há evidência suficiente para confiar nele.

## Situações preparadas

1. **Marta sem sessão:** qualquer consulta devolve 401 e orienta a iniciar sessão.
2. **Paulo consulta 1001:** recebe 404 com a mesma mensagem de um pedido inexistente. Isso é proposital para não revelar dados de outra pessoa; serve para discutir contexto, evidência e segurança.
3. **Celina consulta 1001:** recebe os dados corretamente.
4. **Anexos:** o requisito diz de 1 a 5, mas a API aceita 6. É um defeito didático de valor-limite.
5. **Histórico do 1003:** a resposta afirma estar do mais antigo para o mais recente, mas os dados aparecem na ordem inversa. É um defeito didático de consistência.
6. **Número com letras:** o requisito pede resposta 400 para formato inválido, mas a API responde 404. Isso fica mais visível no M16 com Postman.

## O que não é defeito

- Paulo e um pedido inexistente receberem a mesma mensagem pode ser uma decisão de segurança.
- O sistema não guarda ficheiros reais. A atividade envia somente nomes fictícios de anexos.

## Entrega incorporada do M19/M20

Ao fim do M18, cada equipa deve selecionar cinco casos, ligá-los aos requisitos e riscos, registar os defeitos encontrados e fazer uma defesa curta das escolhas.
