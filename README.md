# Mabuchi Care

**Mabuchi Care** é um protótipo de plataforma web para acompanhamento integrado de pacientes que utilizam a **Gyro Glove**, uma luva desenvolvida para auxiliar na estabilização de tremores e promover maior independência nas atividades cotidianas.

A aplicação organiza informações do paciente, condições de saúde, medicamentos, sessões da luva, avaliações de atividades diárias, familiares autorizados, relatórios e configurações de privacidade em uma interface moderna, responsiva e bilíngue.

> **Importante:** este repositório contém um protótipo de interface funcional. Os dados exibidos são fictícios e não representam recomendações clínicas. O projeto não realiza diagnósticos médicos nem deve ser utilizado como substituto para acompanhamento profissional.

---

## Conteúdo

- [Objetivo do projeto](#objetivo-do-projeto)
- [Principais funcionalidades](#principais-funcionalidades)
- [Telas disponíveis](#telas-disponíveis)
- [Tutorial integrado](#tutorial-integrado)
- [Internacionalização](#internacionalização)
- [Tecnologias utilizadas](#tecnologias-utilizadas)
- [Estrutura do projeto](#estrutura-do-projeto)
- [Como executar](#como-executar)
- [Dados e privacidade](#dados-e-privacidade)
- [Limitações atuais](#limitações-atuais)
- [Próximos passos](#próximos-passos)
- [Modelo de dados sugerido](#modelo-de-dados-sugerido)
- [Contribuição](#contribuição)
- [Licença](#licença)

---

## Objetivo do projeto

A Mabuchi Care foi concebida para apoiar três necessidades observadas no contexto do projeto Gyro Glove:

1. **Promover independência** nas atividades cotidianas.
2. **Tornar visível o cuidado**, que muitas vezes é realizado de maneira não formal pela família.
3. **Compartilhar informações e alertas autorizados** com familiares e profissionais de saúde.

O objetivo da plataforma não é substituir profissionais ou gerar diagnósticos. Ela organiza dados observacionais para ajudar pacientes, cuidadores e profissionais a acompanhar tendências, sessões de uso e mudanças na autonomia ao longo do tempo.

---

## Principais funcionalidades

### Dashboard do paciente

- Visão geral de uso da luva.
- Estimativa observacional de redução do tremor.
- Frequência média registrada.
- Pontuação de independência.
- Tendência de tremor dos últimos sete dias.
- Resumo das atividades diárias.
- Última sessão da Gyro Glove.
- Próximos horários de medicação.

### Perfil do paciente

- Dados pessoais e de contato.
- Data de nascimento e idade.
- Informação da mão dominante.
- Mão em que a luva é utilizada.
- Contato de emergência.
- Situação de moradia.
- Identificação visual do paciente.

### Perfil médico

- Diagnóstico principal informado.
- Outras condições declaradas.
- Data do diagnóstico.
- Lado afetado.
- Mobilidade.
- Histórico de quedas.
- Sintomas percebidos pelo paciente ou cuidador.
- Intensidade subjetiva dos sintomas.

### Medicamentos

- Nome e dosagem dos medicamentos.
- Frequência e horários.
- Linha do tempo diária.
- Registro visual de medicação administrada.
- Histórico de tratamentos informado.

### Monitoramento de tremor

- Frequência dominante.
- Amplitude média.
- Quantidade de sessões.
- Tempo de utilização da luva.
- Tendência observacional em períodos de 7 dias, 30 dias e 6 meses.
- Dados preparados para integração futura com sensores IMU.

### Avaliação de atividades diárias

- Alimentação.
- Escrita.
- Segurar objetos ou copos.
- Uso de talheres.
- Vestimenta.
- Higiene pessoal.
- Classificação entre independente, dificuldade ou necessidade de ajuda.
- Histórico para acompanhamento da autonomia.

### Família e cuidadores

- Cadastro de familiares e cuidadores.
- Designação do cuidador principal.
- Autorização de acesso.
- Permissões granulares.
- Controle sobre visualização de histórico e tendências.
- Recebimento opcional de alertas.
- Separação entre consulta e edição de informações médicas.

### Relatórios e privacidade

- Resumos periódicos de saúde.
- Avaliações de atividades.
- Relatórios de uso da luva.
- Preparação para exportação em PDF.
- Consentimento para compartilhamento.
- Revisão de dados compartilhados.
- Controles de notificação e segurança.

---

## Telas disponíveis

| Tela | Finalidade |
|---|---|
| Dashboard | Visão consolidada do acompanhamento |
| Patient Profile | Dados pessoais e situação do paciente |
| Medical Profile | Condições médicas e sintomas relatados |
| Medications | Medicamentos e horários |
| Tremor Monitoring | Dados da Gyro Glove e tendências |
| Daily Activities | Avaliação da independência |
| Family & Caregivers | Autorização e permissões de familiares |
| Health Reports | Relatórios e histórico |
| Notifications | Alertas e lembretes |
| Privacy & Settings | Consentimento e configuração |
| Tutorial | Guia completo de cadastro e uso diário |

---

## Tutorial integrado

A plataforma inclui uma página de tutorial acessível pelo menu lateral com um fluxo completo de uso:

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

O tutorial também apresenta uma checklist diária, lembrete de segurança e respostas às principais dúvidas sobre diagnóstico, acesso familiar e uso clínico dos dados.

---

## Internacionalização

Atualmente, a interface suporta:

- **English**
- **日本語 — Japanese**

O idioma padrão é inglês. A preferência selecionada pelo usuário é armazenada no `localStorage` do navegador.

As traduções são organizadas em arquivos JSON dentro da pasta [`bundles/`](./bundles):

```text
bundles/
├── en.json
└── ja.json
```

Cada bundle pode conter:

- `labels`: textos visíveis da interface.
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
2. Adicionar o idioma ao elemento `select` em `index.html`.
3. Informar os rótulos traduzidos no novo bundle.
4. Validar o JSON antes da execução.

---

## Tecnologias utilizadas

### Atualmente

- HTML5.
- CSS3.
- JavaScript moderno.
- JSON para bundles de tradução.
- Fontes Google Fonts.
- Interface responsiva sem framework.
- `localStorage` para preferência de idioma.

### Integrações planejadas

- JavaScript ou TypeScript.
- Firebase ou Supabase.
- Autenticação por usuário.
- Controle de acesso por funções.
- Banco de dados para dados clínicos e administrativos.
- API para receber dados da Gyro Glove.
- Exportação de relatórios em PDF.
- Notificações em tempo real.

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

- `index.html`: estrutura completa das telas da plataforma.
- `styles.css`: identidade visual, responsividade e componentes.
- `script.js`: navegação, ações de interface e carregamento dos bundles.
- `bundles/en.json`: configuração do bundle inglês.
- `bundles/ja.json`: configuração do bundle japonês.

---

## Acessar Site

https://johnvictorcouto.github.io/Mabuchi-Care/

## Dados e privacidade

As informações médicas são sensíveis. Uma implementação real deve:

- Solicitar consentimento antes do compartilhamento.
- Permitir revogar acesso a familiares ou cuidadores.
- Limitar cada usuário às informações necessárias.
- Distinguir paciente, cuidador, profissional e administrador.
- Impedir que familiares editem dados clínicos sem autorização.
- Registrar acessos e alterações em dados sensíveis.
- Criptografar dados em trânsito e, quando aplicável, em repouso.
- Armazenar somente dados necessários ao acompanhamento.
- Não interpretar dados observacionais como diagnóstico automático.
- Aplicar as regras locais de proteção de dados e saúde.

---

## Próximos passos

### Curto praz
