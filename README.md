# YouTube Speeder Custom

Extensão leve e personalizável para **Brave** e navegadores baseados em Chromium que adiciona um painel flutuante totalmente configurável e atalhos de teclado inteligentes para controlar a velocidade de reprodução de vídeos no YouTube (de `0.1x` até `16x`).

## ✨ Funcionalidades

* **Atalhos com Alternância Inteligente (Toggle):** Pressione uma tecla de velocidade fixa (como `Z` para `8.00x` ou `A` para `3.00x`) para ativá-la na hora e pressione a **mesma tecla novamente** para retornar exatamente à velocidade anterior em que o vídeo estava.
* **Barra flutuante interativa:** Controle deslizante (slider) de `0.1x` a `16x` combinado com botões de acesso rápido.
* **Botões personalizáveis:**
  * Clique em qualquer botão numérico para aplicar a velocidade na hora.
  * Clique no botão **`+`** para cadastrar novas velocidades personalizadas na barra.
  * Clique com o **botão direito** sobre qualquer valor para abrir o menu rápido de remoção (**Remover valor**).
* **Movimentação livre e posições pré-setadas:**
  * **Arrastar livremente:** Clique e segure no topo do painel (área do indicador de velocidade) para movê-lo para qualquer ponto da tela.
  * **Posições rápidas:** Escolha entre 6 posições pré-definidas nas configurações (*Superior Esquerdo*, *Superior Centralizado*, *Superior Direito*, *Inferior Esquerdo*, *Inferior Centralizado* e *Inferior Direito*).
* **Redimensionamento proporcional na diagonal:** Arraste a alça no canto inferior direito (`↘`) para aumentar ou diminuir o tamanho do painel mantendo todas as proporções internas.
* **Configurações visuais sem mexer no código:** Clique no ícone **`⚙️`** (ou com o botão direito no painel) para visualizar, editar, remover ou criar novos atalhos de teclado diretamente pela interface.
* **Salvamento automático:** Todas as alterações (atalhos, botões, posição e escala) ficam salvas localmente no navegador.

## ⌨️ Atalhos de Teclado (Padrão)

Os atalhos funcionam apenas enquanto você assiste ao vídeo (não interferem ao digitar na barra de busca ou nos comentários) e podem ser editados ou removidos na tela de configurações:

| Tecla | Ação |
| :--- | :--- |
| **`A`** | Alterna para **`3.00x`** (2º toque volta à velocidade anterior) |
| **`Z`** | Alterna para **`8.00x`** (2º toque volta à velocidade anterior) |
| **`Q`** | Alterna para **`1.75x`** (2º toque volta à velocidade anterior) |
| **`R`** | Alterna para **`1.00x`** (2º toque volta à velocidade anterior) |
| **`D`** | Aumenta a velocidade em **`+0.25x`** |
| **`S`** | Diminui a velocidade em **`-0.25x`** |
| **`V`** | Mostra ou oculta o painel flutuante na tela |

## 🚀 Como Instalar no Brave / Chrome

1. Baixe a versão mais recente na aba **[Releases](../../releases)** e extraia o arquivo `.zip` em uma pasta fixa no seu computador (ou clone/baixe os arquivos deste repositório).
2. Abra o navegador e acesse `brave://extensions` (ou `chrome://extensions`).
3. Ative a chave **Modo do desenvolvedor** no canto superior direito.
4. Clique em **Carregar sem compactação** (*Load unpacked*) e selecione a pasta onde os arquivos foram extraídos.
5. Abra ou recarregue (`F5`) qualquer vídeo no YouTube para começar a usar.
