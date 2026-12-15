# Mabuchi Care

Mabuchi Care é um protótipo visual e interativo de uma plataforma web para acompanhamento integrado de pacientes que utilizam a **Gyro Glove**, uma luva desenvolvida para auxiliar na estabilização de tremores e promover maior independência nas atividades cotidianas.

A interface organiza dados pessoais, condições clínicas, medicamentos, sessões da luva, avaliações de atividades diárias, familiares autorizados, relatórios, notificações e configurações de privacidade.

> **Aviso importante:** este repositório é apenas um protótipo visual. Os dados, contas, sessões, conexões e relatórios são fictícios ou simulados. A plataforma não realiza diagnósticos, não calcula recomendações clínicas e não substitui acompanhamento médico profissional.

## Conteúdo

- [Visão geral](#visão-geral)
- [Tela de acesso](#tela-de-acesso)
- [Principais recursos](#principais-recursos)
- [Telas disponíveis](#telas-disponíveis)
- [Escala de Hoehn e Yahr](#escala-de-hoehn-e-yahr)
- [Tutorial integrado](#tutorial-integrado)
- [Internacionalização](#internacionalização)
- [Acessibilidade e preferências](#acessibilidade-e-preferências)
- [Tecnologias utilizadas](#tecnologias-utilizadas)
- [Como executar](#como-executar)
- [Estrutura do projeto](#estrutura-do-projeto)
- [Dados e persistência](#dados-e-persistência)
- [Privacidade e segurança](#privacidade-e-segurança)
- [Limitações atuais](#limitações-atuais)
- [Próximos passos](#próximos-passos)
- [Modelo de dados sugerido](#modelo-de-dados-sugerido)
- [Contribuição](#contribuição)
- [Licença](#licença)

---

## Visão geral

O projeto foi concebido para apoiar três necessidades observadas no contexto da Gyro Glove:

1. Promover independência nas atividades cotidianas.
2. Tornar visível o cuidado realizado por familiares e cuidadores.
3. Organizar observações, alertas e tendências autorizadas para pacientes, cuidadores e profissionais.

A aplicação demonstra o fluxo completo de interface sem depender de servidor ou banco de dados. Todas as ações importantes são representadas por modais, mensagens de feedback e mudanças visuais no navegador.

---

## Tela de acesso

Ao abrir o projeto, o usuário vê uma tela de login antes do painel principal.

### Recursos da tela de login

- Campo de email e senha.
- Opção para exibir ou ocultar a senha.
- Campo “Remember me”.
- Recuperação de senha visual.
- Alternância para criar uma conta.
- Seleção de perfil: cuidador, paciente ou profissional clínico.
- Seletor de idioma em inglês e japonês.
- Rodapé fixo com copyright, Privacidade e Ajuda.
- Fluxo visual de entrada para o painel principal.
- Rodapé responsivo e compatível com telas menores.

> O login, o cadastro e a recuperação de senha são simulados no front-end. Não há autenticação segura ou credenciais reais neste protótipo.

---

## Principais recursos

### Dashboard

- Visão geral de uso da Gyro Glove.
- Estimativa observacional de redução do tremor.
- Frequência média registrada.
- Pontuação de independência.
- Tendência dos últimos sete dias.
- Resumo das atividades do dia.
- Última sessão realizada.
- Próximos horários de medicação.
- Status visual de sincronização.
- Registro rápido de observações de cuidado.

### Perfil do paciente

- Dados pessoais e de contato.
- Data de nascimento.
- Mão dominante.
- Mão em que a luva é utilizada.
- Endereço e situação de moradia.
- Contato de emergência.
- Troca entre pacientes.
- Cadastro visual de novos pacientes.
- Busca de pacientes por nome ou ID.

### Perfil médico

- Diagnóstico principal informado.
- Data do diagnóstico.
- Lado afetado.
- Mobilidade.
- Histórico de quedas.
- Outras condições declaradas.
- Sintomas observados.
- Intensidade percebida.
- Escala clínica de Hoehn & Yahr.
- Campo para observações médicas informadas pelo usuário.

### Medicamentos

- Cadastro visual de medicamentos.
- Dosagem e frequência.
- Horários de administração.
- Linha do tempo diária.
- Registro visual de doses administradas.
- Status ativo ou agendado.
- Formulário visual de novo medicamento.

### Monitoramento de tremor

- Frequência dominante.
- Amplitude média.
- Número de sessões.
- Tempo total de utilização.
- Tendências de 7 dias, 30 dias e 6 meses.
- Gráficos de linha e barras.
- Dados preparados visualmente para futura integração com sensores IMU.

### Avaliação de atividades

- Alimentação.
- Escrita.
- Segurar copos.
- Uso de talheres.
- Vestimenta.
- Higiene pessoal.
- Avaliação independente, difícil ou com necessidade de ajuda.
- Formato pronto para copiar para a área de transferência.

### Família e cuidadores

- Lista de contatos autorizados.
- Cuidador principal.
- Convite visual de novos cuidadores.
- Permissões de leitura.
- Permissões de histórico e tendências.
- Permissões de alertas.
- Restrição visual para edição médica.
- Separação entre acesso de consulta e acesso administrativo.

### Saúde e relatórios

- Resumos periódicos.
- Avaliação mensal de atividades.
- Relatório de uso da luva.
- Prévia completa antes de exportar.
- Opções de conteúdo do relatório.
- Compartilhamento seguro simulado.
- Preparação visual para PDF.
- Histórico de consentimentos.

### Notificações

- Lembretes de medicamentos.
- Sessões concluídas.
- Atualizações de acesso familiar.
- Marcar todas como lidas.
- Abrir detalhes de uma notificação.
- Contador de notificações não lidas.

### Busca global

- Busca rápida por páginas.
- Atalho de teclado com `Ctrl+K` ou `Cmd+K`.
- Navegação direta por medicamentos, relatórios e perfis.
- Estado visual de resultados vazios.
- Fechamento com `Esc`.

### Linha do tempo e observações

- Registro visual de observações.
- Tipos como queda, sono, estresse, medicamento ou observação geral.
- Data e hora de ocorrência.
- Opção de compartilhamento com cuidadores autorizados.
- Feedback após salvar.

---

## Telas disponíveis

| Tela | Finalidade |
|---|---|
| Login | Entrada, cadastro e recuperação visual de conta |
| Dashboard | Visão consolidada do acompanhamento |
| Patient Profile | Dados pessoais e situação do paciente |
| Medical Profile | Condições médicas, sintomas e escala de mobilidade |
| Medications | Medicamentos, dosagens e horários |
| Tremor Monitoring | Dados da Gyro Glove e tendências |
| Daily Activities | Avaliação da independência |
| Family & Caregivers | Autorizações e permissões |
| Health Reports | Relatórios e prévia de compartilhamento |
| Notifications | Alertas e lembretes |
| Privacy & Settings | Consentimento, segurança e acessibilidade |
| Tutorial | Guia completo de cadastro e uso diário |

---

## Escala de Hoehn e Yahr

A tela de perfil médico utiliza uma interface visual para os cinco estágios tradicionais da Escala de Hoehn & Yahr.

| Estágio | Descrição |
|---|---|
| 1 | Sintomas predominantemente unilaterais, com incapacidade funcional mínima ou inexistente |
| 2 | Sintomas bilaterais sem comprometimento significativo do equilíbrio |
| 3 | Sintomas bilaterais leves a moderados, com reflexos posturais prejudicados, mas mantendo deambulação independente |
| 4 | Incapacidade grave, com necessidade de assistência para permanecer em pé ou caminhar |
| 5 | Necessidade de cadeira de rodas ou confinamento ao leito sem assistência constante |

Cada estágio apresenta uma descrição resumida e pode ser selecionado visualmente no formulário. A escala é exibida como informação clínica de referência e não substitui avaliação médica.

---

## Tutorial integrado

A plataforma inclui um tutorial acessível pelo menu lateral com um fluxo completo de uso:

1. Seleção do paciente.
2. Revisão do Dashboard.
3. Cadastro do perfil do paciente.
4. Registro do perfil médico.
5. Cadastro de medicamentos.
6. Preparação da Gyro Glove.
7. Revisão das observações de tremor.
8. Avaliação das atividades diárias.
9. Autorização de família e cuidadores.
10. Configuração de privacidade e alertas.
11. Exportação e compartilhamento de relatórios.

O tutorial também oferece:

- Checklist diária persistida visualmente durante o uso.
- Lembrete de segurança.
- Respostas às principais dúvidas sobre diagnóstico, acesso familiar e uso clínico dos dados.
- Onboarding inicial em três etapas.

---

## Internacionalização

O protótipo suporta dois idiomas:

- English
- Japanese — 日本語

O idioma pode ser alterado:

- Na tela de login.
- No cabeçalho do painel.
- Nas preferências da aplicação.

A preferência é armazenada no `localStorage` do navegador.

As traduções ficam organizadas em:

```text
bundles/
├── en.json
└── ja.json
```

Cada bundle pode conter:

- `labels`: textos visíveis.
- `ariaLabels`: textos usados por atributos de acessibilidade.
- `language`: nome do idioma.

Exemplo:

```json
{
  "language": "Japanese",
  "labels": {
    "Dashboard": "ダッシュボード"
  },
  "ariaLabels": {
    "Abrir menu": "メニューを開く"
  }
}
```

Para adicionar outro idioma:

1. Criar `bundles/<código>.json`.
2. Adicionar o idioma aos seletores existentes em `index.html`.
3. Informar os rótulos traduzidos no novo bundle.
4. Validar o conteúdo JSON.
5. Testar login, dashboard e formulários no novo idioma.

---

## Acessibilidade e preferências

O protótipo inclui recursos de apresentação para melhorar o uso:

- Modo escuro.
- Texto ampliado.
- Alto contraste.
- Redução de movimento.
- Navegação por teclado.
- Foco visível em controles.
- Modais com semântica de diálogo.
- Atributos `aria-label` e estados selecionados.
- Alternância clara de abas e opções.
- Layout responsivo para celular, tablet e desktop.
- Preferências armazenadas no navegador.

---

## Tecnologias utilizadas

### Implementado no protótipo

- HTML5.
- CSS3.
- JavaScript moderno.
- JSON para internacionalização.
- Google Fonts.
- `localStorage` para preferências e estado visual.
- Interface responsiva sem framework.
- Modal, busca global e navegação totalmente no front-end.

### Preparado visualmente para integrações futuras

- Autenticação por usuário.
- Firebase, Supabase ou outro backend.
- Banco de dados clínico.
- API da Gyro Glove.
- WebSocket ou notificações em tempo real.
- Bluetooth para sensores e dispositivos.
- Exportação real de PDF.
- Controle de acesso por função.
- Registro de auditoria.

---

## Como executar

### Opção 1: abrir diretamente

Abra o arquivo [`index.html`](./index.html) em um navegador moderno.

### Opção 2: executar com servidor local

Com Python instalado:

```bash
python -m http.server 5500
```

Depois acesse:

```text
http://localhost:5500
```

Com Node.js e `npx`:

```bash
npx serve .
```

Um servidor local é recomendado para testar corretamente o carregamento dos bundles de idioma e o `localStorage`.

---

## Estrutura do projeto

```text
Projeto/
├── bundles/
│   ├── en.json
│   └── ja.json
├── index.html
├── script.js
├── styles.css
├── LICENSE
└── README.md
```

### Arquivos principais

- [`index.html`](./index.html): estrutura das telas, autenticação e componentes.
- [`styles.css`](./styles.css): identidade visual, temas e responsividade.
- [`script.js`](./script.js): navegação, formulários, modais, idiomas e preferências.
- [`bundles/en.json`](./bundles/en.json): textos em inglês.
- [`bundles/ja.json`](./bundles/ja.json): textos em japonês.
- [`LICENSE`](./LICENSE): licença MIT.

---

## Dados e persistência

Atualmente, os dados exibidos são fictícios e permanecem apenas como estado visual ou no `localStorage` para preferências e seleção de idioma.

Não há neste protótipo:

- Banco de dados persistente.
- Armazenamento seguro de usuários.
- API da Gyro Glove.
- Sincronização real.
- Exportação real de PDF.
- Compartilhamento seguro.
- Auditoria de acessos.

---

## Privacidade e segurança

As informações médicas são sensíveis. Uma implementação real deve incluir:

- Consentimento explícito antes do compartilhamento.
- Revogação imediata de acessos familiares.
- Perfis separados por paciente, cuidador, profissional e administrador.
- Permissões granulares por finalidade.
- Restrição de edição médica.
- Histórico de consentimento e alterações.
- Registro de visualizações e downloads.
- Autenticação com proteção contra sessões indevidas.
- Criptografia de dados em trânsito e em repouso.
- Minimização e retenção limitada dos dados.
- Conformidade com LGPD e regras locais aplicáveis à saúde.
- Avisos claros de que dados observacionais não são diagnósticos.

---

## Limitações atuais

- Não há autenticação backend.
- Não há persistência de pacientes ou prontuários.
- Não há medição real da Gyro Glove.
- Não há geração real de PDF.
- Não há envio real de convites ou notificações.
- Não há controle real de consentimento.
- Não há sincronização entre dispositivos.
- Os dados podem ser usados apenas como demonstração visual.

## Acessar o site

https://johnvictorcouto.github.io/Mabuchi-Care/

---

## Licença

Este projeto está licenciado sob a [MIT License](./LICENSE).
