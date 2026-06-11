# IAs Consultadas
1. Chatgpt
2. Gemini
3. Claude

# Prompt Utilizado
Crie uma aplicação web usando HTML, CSS e JavaScript puro (sem biblioteca ou frameworks).

O tema da aplicação deve ser uma lista de cantoras favoritas.

A aplicação deve ser uma tela de login com usuário indicando "aluno" e senha "fiap2025". Se o login estiver incorreto ou algum campo estiver vazio, deve indicar uma mensagem de erro na tela.

Caso dê certo, após o login, o usuário deve conseguir:
- Adicionar uma cantora no início da lista
- Adicionar uma cantora no final da lista 
- Visualizar todas as cantoras
- Editar uma cantora que esteja indicada na lista
- Remover uma cantora que esteja indicada na lista 

A lista deve iniciar com pelo menos 3 cantoras cadastradas e a tela deve ser atualizada automaticamente sempre que houver alguma alteração.

Validações:
- Os campos de login não podem ser enviados vazios
- Não permitir cantoras com o nome vazio 
- Ao editar uma cantora, se o usuário cancelar ou deixar o campo vazio, o valor original deve permanecer sem alteração
- A remoção deve ser feita pelo índice do item e não pelo valor 

Requisitos técnicos: 
- Armazenar as cantoras em uma array de string
- Não utilizar objetos na array
- Organizar toda a lógica em funções nomeadas
- Separar o código de index.html, style.css e script.js

# Comentários sobre os retornos das IA's
- ChatGPT: 
Pontos positivos: 
 - Login funcional.
 - Permite aidiconar no ínicio e no final da lista.
 - Vizualizar lista.
 - Editar e remover cantoras.
Observações:
 - Edição e remoção dependentes da digitação manual do índice.
 - Utiliza alert() para algumas mensagens.

- Gemini: 
Pontos positivos: 
 - Login funcional.
 - CRUD completo.
 - Botões de editar e remover diretamente em cada cantora.
 - Mensagens de erro exibidas na tela.
Observações:
 - Utiliza prompt() para editar as cantoras.
 - Interface um pouco mais simples visualmente. 

- Claude: 
Pontos possitivos:
 - Login funcional.
 - CRUD completo.
 - Interface mais elaborada.
 - Código bem organizado.
Observações:
 - Utiliza prompt() para edição
 - Código mais extenso e robusto do que o necessário.

# Justificativa da escolha da IA
 Escolhi o Gemini como base, pois ela foi a que atendeu aos requisitos, interface simples e organizada, apesenta botões individuais para editar e remover os items e possui um código fácil de entender e manter.

