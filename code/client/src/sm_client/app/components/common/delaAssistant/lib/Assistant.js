// import { A2AClient } from "https://unpkg.com/@a2a-js/sdk@0.2.4/dist/client/index.js";
import { A2AClient } from "./A2AClient.js";
import { serviceUrl, getAuthToken } from "./auth.js";

export class Assistant extends HTMLElement {
  static observedAttributes = [
    "whiteboard",
    "fab",
    "mode",
    "endpoint",
    "token",
    "guidance",
  ];

  version = "__VERSION__";

  state = "collapsed";
  socket = undefined;
  sessionStart = undefined;
  #sessionTimeout = 60 * 60 * 1000; // 60 minutes
  #pings = new Set();
  #lastPingTime;
  #lastMessageTime;
  #keepaliveTimer;
  #active = false;
  #contextId;

  #tab = "disclaimer";

  #auth;
  #client;
  root;

  #currenttask;
  #hasLoadedHistory = false;
  #hasMessages = false;

  constructor() {
    super();

    this.root = this.attachShadow({ mode: "open" });
  }

  attributeChangedCallback(name, oldValue, newValue) {
    if (name === "whiteboard") {
      this.#initializeWhiteboard();
    }

    if (name === "fab" && this.fab) {
      if (newValue === "false") {
        this.fab.classList.add("disabled");
      } else {
        this.fab.classList.remove("disabled");
      }
    }

    if (
      name === "endpoint" &&
      this.conversationTab &&
      this.conversationTab.style.display === "flex"
    ) {
      this.stopConversation();
      this.startConversation();
    }
  }

  #whiteboardId;

  #initializeWhiteboard() {
    if (!this.hasAttribute("whiteboard")) {
      return;
    }

    const elementId = this.getAttribute("whiteboard");

    if (!elementId) {
      return;
    }

    if (this.#whiteboardId === elementId) {
      return;
    }

    this.#whiteboardId = elementId;

    const el = document.getElementById(elementId);

    console.log(elementId);
  }

  connectedCallback() {
    this.style.zIndex = 1000;

    this.styles = document.createElement("link");
    this.styles.setAttribute("rel", "stylesheet");
    this.styles.setAttribute(
      "href",
      new URL("./Assistant.css", import.meta.url),
    );
    this.root.appendChild(this.styles);

    this.wrapper = document.createElement("div");
    this.wrapper.id = "wrapper";
    this.root.append(this.wrapper);

    this.fab = document.createElement("div");
    this.fab.setAttribute("id", "fab");

    if (this.getAttribute("fab") === "false") {
      this.fab.classList.add("disabled");
    }

    this.wrapper.append(this.fab);

    this.logo = document.createElement("div");
    this.logo.setAttribute("id", "logo");

    this.expander = document.createElement("button");
    this.expander.setAttribute("tabindex", "-1");
    this.expander.appendChild(this.logo);
    this.fab.append(this.expander);

    this.expander.addEventListener("click", this.toggleExpand.bind(this));

    this.container = document.createElement("div");
    this.container.id = "container";
    this.container.style.display = "none";

    if (this.getAttribute("mode") === "standalone") {
      this.container.classList.add("standalone");
    }

    this.wrapper.append(this.container);

    this.tab = document.createElement("div");
    this.tab.id = "tab";
    this.container.append(this.tab);

    this.header = document.createElement("div");
    this.header.setAttribute("class", "header");
    this.tab.append(this.header);

    this.headerName = document.createElement("span");
    this.headerName.setAttribute("id", "headername");
    this.headerName.setAttribute("localization-key", "header-name");
    this.headerName.innerText = "Ask Dela";
    this.header.append(this.headerName);

    this.disclaimerLink = document.createElement("span");
    this.disclaimerLink.setAttribute("id", "disclaimerLink");
    this.disclaimerLink.setAttribute("localization-key", "disclaimer-link");
    this.disclaimerLink.innerHTML = `<img src="${new URL('./information-circle.svg', import.meta.url)}" width="14" height="14" alt="" /><span>Disclaimer</span>`;
    this.disclaimerLink.addEventListener("click", () =>
      this.selectTab("disclaimer"),
    );
    this.header.append(this.disclaimerLink);

    // Help button (placed in sub-header): opens usage tips dialog
    this.infoButton = document.createElement("button");
    this.infoButton.setAttribute("id", "infoButton");
    this.infoButton.setAttribute("class", "info-btn");
    this.infoButton.innerHTML = `<img src="${new URL('./question-mark-circle.svg', import.meta.url)}" width="18" height="18" alt="Help" />`;
    this.infoButton.title = "How to get the best results from Ask Dela";
    this.infoButton.addEventListener("click", (e) => {
      e.stopPropagation();
      this.showInfoDialog();
    });

    // Info Dialog
    this.infoDialog = document.createElement("div");
    this.infoDialog.setAttribute("id", "infoDialog");
    this.infoDialog.setAttribute("class", "info-dialog");
    this.infoDialog.style.display = "none";

    const infoDialogBox = document.createElement("div");
    infoDialogBox.setAttribute("class", "info-dialog-box");

    const infoDialogHeader = document.createElement("div");
    infoDialogHeader.setAttribute("class", "info-dialog-header");
    infoDialogHeader.innerHTML = '<span>Ask Dela – Instructions</span><button class="info-dialog-close-btn">&times;</button>';
    infoDialogBox.append(infoDialogHeader);

    const infoDialogContent = document.createElement("div");
    infoDialogContent.setAttribute("class", "info-dialog-content");
    infoDialogContent.innerHTML = `
      <h3>How to get the best results from Ask Dela</h3>
      <p>Ask Dela is an AI-powered assistant that answers natural language questions by searching documents managed in TIP's Document Management module, so you can quickly find procedures, policies, and instructions without manually searching through files.</p>

      <div class="info-section">
        <p><strong>Be specific with your questions.</strong> Ask Dela performs best when asked specific, well-defined questions related to your organization's documents. Open-ended or vague questions may result in less accurate or incomplete answers.</p>
      </div>

      <div class="info-section">
        <p><strong>Provide relevant context.</strong> Sharing a problem scenario, your role, or other relevant context helps Dela retrieve the most relevant information.</p>
      </div>

      <div class="info-section">
        <p><strong>Use familiar document terminology.</strong> Ask Dela searches your organization's uploaded documents—SOPs, work instructions, quality manuals, policies, and other files managed in TIP's Document Management module. Using the terminology found in those documents will improve results.</p>
      </div>

      <div class="info-section">
        <p><strong>Confirm results for critical decisions.</strong> Dela's responses are generated from your documents and may occasionally misinterpret your question or the source material. Always validate answers before acting on critical decisions.</p>
      </div>

      <div class="info-section">
        <p><strong>Review source citations.</strong> Dela provides references to the source documents used in each response. Click the citation links to verify the full context of the original document.</p>
      </div>

      <div class="info-section">
        <p><strong>Document scope.</strong> Dela only searches documents that have been indexed through TIP's Document Management module. It does not have access to TIP application data such as inspection records, non-conformances, or other transactional information. If a document has not been uploaded or linked in Document Management, or if the DM Type has not been enabled for Dela search, it will not appear in results.</p>
      </div>

      <div class="info-section">
        <p><strong>Supported file types.</strong> Dela can search Word documents, spreadsheets, PDFs, presentations, web documents, and images. CAD files, video/audio, archives, and executables are not supported.</p>
      </div>

      <div class="info-section">
        <p><strong>Security and access controls apply.</strong> Dela enforces your TIP security permissions. You will only receive results from documents your role and security group are authorized to access. If you are not getting expected results, confirm your security settings with your administrator.</p>
      </div>

      <div class="info-section">
        <p><strong>Report issues.</strong> If you encounter persistent issues or inaccuracies, report them to your TIP administrator so the system can be improved or reconfigured as needed.</p>
      </div>
    `;
    infoDialogBox.append(infoDialogContent);

    this.infoDialog.append(infoDialogBox);
    this.container.append(this.infoDialog);

    // Event listeners for info dialog
    infoDialogHeader.querySelector('.info-dialog-close-btn').addEventListener("click", () => this.hideInfoDialog());
    this.infoDialog.addEventListener("click", (e) => {
      if (e.target === this.infoDialog) {
        this.hideInfoDialog();
      }
    });

    // Clear Chat button
    this.clearChatButton = document.createElement("button");
    this.clearChatButton.setAttribute("id", "clearChatButton");
    this.clearChatButton.setAttribute("class", "clear-chat-btn");
    this.clearChatButton.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" width="16" height="16"><path stroke-linecap="round" stroke-linejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10"/></svg>';
    this.clearChatButton.title = "Clear Chat";
    this.clearChatButton.addEventListener("click", () => this.showClearChatDialog());

    // Clear Chat Confirmation Dialog
    this.clearChatDialog = document.createElement("div");
    this.clearChatDialog.setAttribute("id", "clearChatDialog");
    this.clearChatDialog.setAttribute("class", "clear-chat-dialog");
    this.clearChatDialog.style.display = "none";

    const dialogBox = document.createElement("div");
    dialogBox.setAttribute("class", "dialog-box");

    const dialogHeader = document.createElement("div");
    dialogHeader.setAttribute("class", "dialog-header");
    dialogHeader.innerHTML = '<span>New Chat?</span><button class="dialog-close-btn">&times;</button>';
    dialogBox.append(dialogHeader);

    const dialogContent = document.createElement("div");
    dialogContent.setAttribute("class", "dialog-content");
    dialogContent.innerText = "Are you sure you want to permanently clear the dialogue?";
    dialogBox.append(dialogContent);

    const dialogActions = document.createElement("div");
    dialogActions.setAttribute("class", "dialog-actions");
    dialogActions.innerHTML = '<button class="dialog-yes-btn">Yes</button><button class="dialog-cancel-btn">Cancel</button>';
    dialogBox.append(dialogActions);

    this.clearChatDialog.append(dialogBox);
    this.container.append(this.clearChatDialog);

    // Event listeners for dialog
    dialogHeader.querySelector('.dialog-close-btn').addEventListener("click", () => this.hideClearChatDialog());
    dialogActions.querySelector('.dialog-yes-btn').addEventListener("click", () => {
      this.clearChat();
      this.hideClearChatDialog();
    });
    dialogActions.querySelector('.dialog-cancel-btn').addEventListener("click", () => this.hideClearChatDialog());
    this.clearChatDialog.addEventListener("click", (e) => {
      if (e.target === this.clearChatDialog) {
        this.hideClearChatDialog();
      }
    });

    // Sub-header row: clear chat + help icons, positioned below main header
    this.subHeader = document.createElement("div");
    this.subHeader.setAttribute("class", "sub-header");
    this.subHeader.append(this.clearChatButton);
    this.subHeader.append(this.infoButton);
    this.tab.append(this.subHeader);

    this.disclaimerTab = document.createElement("div");
    this.disclaimerTab.setAttribute("id", "disclaimerTab");
    this.disclaimerTab.classList.add("tab");
    this.tab.append(this.disclaimerTab);

    this.disclaimer = document.createElement("deltek-assistant-disclaimer");
    this.disclaimer.addEventListener("acknowledged", () =>
      this.selectTab("conversation"),
    );
    this.disclaimerTab.append(this.disclaimer);

    this.headerSlot = document.createElement("slot");
    this.headerSlot.name = "header";
    this.header.appendChild(this.headerSlot);

    this.closer = document.createElement("button");
    this.closer.setAttribute("id", "closer");
    this.closer.addEventListener("click", this.toggleExpand.bind(this));
    this.header.append(this.closer);

    this.conversationTab = document.createElement("div");
    this.conversationTab.setAttribute("id", "conversationTab");
    this.conversationTab.classList.add("tab");
    this.tab.append(this.conversationTab);

    this.conversation = document.createElement("deltek-assistant-conversation");
    this.conversation.addEventListener("feedback", this.onfeedback.bind(this));
    this.conversation.addEventListener("suggested-click", (event) => {
      // Send the suggested question as a message
      this.onsenda2a({ message: event.detail.question });
    });
    this.conversationTab.append(this.conversation);

    this.prompt = document.createElement("deltek-assistant-prompt");
    this.prompt.addEventListener("send", this.onsenda2a.bind(this));
    this.conversationTab.append(this.prompt);

    this.#lastPingTime = Date.now();
    this.#lastMessageTime = Date.now();
    //this.#keepaliveTimer = setInterval(this.#keepalive.bind(this), 1000);

    this.#initializeWhiteboard();
  }

  selectTab(tab) {
    if (this.#tab === tab) {
      return;
    }

    if (this.#tab === "disclaimer" && tab != "disclaimer") {
      localStorage.setItem("dela-disclaimer-ack", Date.now().toString());
      this.hideDisclaimer();
    }

    if (this.#tab === "conversation") {
      if (tab !== "disclaimer" || !this.#active) {
        this.stopConversation();
      } else if (this.#active) {
        this.hideConversation();
      }
    }

    if (tab === "conversation") {
      if (this.#active) {
        this.showConversation();
      } else {
        this.startConversation();
      }
    }

    if (tab === "disclaimer") {
      this.showDisclaimer();
    }

    this.#tab = tab;
  }

  getEndpoint() {
    if (this.hasAttribute("endpoint")) {
      const endpoint = this.getAttribute("endpoint");

      if (endpoint) {
        try {
          const url = new URL(endpoint);

          if (url.protocol === "http:" || url.protocol === "https:") {
            return url.toString();
          }
        } catch (ex) {
          console.warn("endpoint attribute invalid", endpoint, ex);
        }
      }
    }

    return serviceUrl("assistant");
  }

  getToken() {
    if (this.hasAttribute("token")) {
      const token = this.getAttribute("token");

      return token;
    }

    return getAuthToken();
  }

  async startConversation() {
    this.showConversation();
    this.prompt.disable();

    this.sessionStart = Date.now();

    let tokens;

    try {
      this.#client = new A2AClient(this.getEndpoint(), async () => {
        return {
          Authorization: `Bearer ${this.getToken()}`,
        };
      });

      // Set user avatar BEFORE loading history so history messages use correct initials
      const tipUser = window.tipUserContext;
      if (tipUser) {
        const first = tipUser.firstName ? tipUser.firstName[0] : '';
        const last = tipUser.lastName ? tipUser.lastName[0] : '';
        this.conversation.setAvatar((first + last).toUpperCase() || '?');
      }

      // TIP Integration: Load most recent conversation or create new one
      await this.#loadMostRecentConversation();

      // TIP Integration: Only start AI message bubble if we haven't loaded history
      // If history was loaded, messages are already displayed
      if (!this.#hasMessages) {
        this.conversation.startMessage(this.sessionStart, {}, "ai");
      }

    } catch (err) {
      return this.onerror(err);
    }

    //if (!tokens.access_token) {
    //  return this.onerror(tokens.error);
    // }

    //const protocol = `jwt.bearer.authorization.ti.replicon.com.${tokens.access_token}`;

    const url = new URL(import.meta.url);

    //this.socket = new WebSocket(
    //  `${url.protocol === "https:" ? "wss:" : "ws:"}//${url.host}/chat`,
    //  protocol ? protocol : undefined
    //);

    //this.socket.addEventListener("message", this.onmessage.bind(this));
    //this.socket.addEventListener("open", this.onopen.bind(this));
    //this.socket.addEventListener("close", this.onclose.bind(this));
    //this.socket.addEventListener("error", this.onerror.bind(this));

    this.#active = true;

    this.onopen();
  }

  stopConversation() {
    this.hideConversation();
    if (this.socket) {
      this.socket.close();
    }

    this.conversation.clear();
    this.#active = false;

    // TIP Integration: Reset history flags when closing
    // This ensures welcome message can show again on next open if appropriate
    this.#hasLoadedHistory = false;
    this.#hasMessages = false;
  }

  /**
   * TIP Integration: Load recent conversation history in a single HTTP call.
   * Replaces N+1 pattern (getConversations + N × getConversationMessages).
   */
  async #loadMostRecentConversation() {
    try {
      console.log('[Dela] Loading conversation history...');

      const result = await this.#client.getRecentMessages(50);

      if (result && result.conversationId) {
        // Resume the most recent conversation so new messages continue in it
        this.#contextId = result.conversationId;
        console.log(`[Dela] Resuming conversation: ${this.#contextId}`);

        await this.#renderMessages(result.messages || []);
      } else {
        console.log('[Dela] No existing conversations, starting new one');
        this.#contextId = crypto.randomUUID();
        this.#hasLoadedHistory = false;
        this.#hasMessages = false;
      }

    } catch (error) {
      console.error('[Dela] Failed to load conversation history:', error);
      this.#contextId = crypto.randomUUID();
      this.#hasLoadedHistory = false;
      this.#hasMessages = false;
    }
  }

  /**
   * Render an array of messages (already in chronological order) into the conversation UI.
   * @param {Array} messages
   */
  async #renderMessages(messages) {
    if (!messages || messages.length === 0) {
      this.#hasLoadedHistory = false;
      this.#hasMessages = false;
      return;
    }

    console.log(`[Dela] Rendering ${messages.length} messages`);

    for (let i = 0; i < messages.length; i++) {
      const msg = messages[i];
      const timestamp = Date.now() + i;

      if (msg.role === 'user') {
        this.conversation.startMessage(timestamp, {}, "human");
        this.conversation.appendMessage(timestamp, msg.content);
        this.conversation.finishMessage(timestamp);
      } else if (msg.role === 'assistant') {
        this.conversation.startMessage(timestamp, {}, "ai");
        this.conversation.appendMessage(timestamp, msg.content);
        this.conversation.finishMessage(timestamp);
      }
    }

    this.#hasLoadedHistory = true;
    this.#hasMessages = true;
    console.log(`[Dela] Successfully rendered ${messages.length} messages`);
  }

  /**
   * TIP Integration: Load messages from multiple conversations and merge them chronologically
   * @param {Array} conversations - Array of conversation objects to load messages from
   */
  async #loadConversationHistoryFromMultiple(conversations) {
    try {
      console.log(`[Dela] Fetching messages from ${conversations.length} conversation(s)...`);

      // Fetch messages from all conversations in parallel
      const messagePromises = conversations.map(conv =>
        this.#client.getConversationMessages(conv.conversationId)
          .then(messages => ({
            conversationId: conv.conversationId,
            messages: messages || []
          }))
          .catch(error => {
            console.error(`[Dela] Failed to load messages from conversation ${conv.conversationId}:`, error);
            return { conversationId: conv.conversationId, messages: [] };
          })
      );

      const results = await Promise.all(messagePromises);

      // Merge all messages and add conversation metadata
      let allMessages = [];
      for (const result of results) {
        const messagesWithMeta = result.messages.map(msg => ({
          ...msg,
          conversationId: result.conversationId,
          // Parse createdAt to Date for sorting
          createdAtDate: new Date(msg.createdAt)
        }));
        allMessages = allMessages.concat(messagesWithMeta);
      }

      // Sort all messages by creation time (chronological order - oldest first)
      allMessages.sort((a, b) => a.createdAtDate - b.createdAtDate);

      console.log(`[Dela] Total messages loaded: ${allMessages.length}`);
      console.log(`[Dela] Message timeline:`, allMessages.map(m => ({
        role: m.role,
        time: m.createdAt,
        preview: m.content.substring(0, 30) + '...'
      })));

      // Render messages in chronological order
      if (allMessages.length > 0) {
        for (let i = 0; i < allMessages.length; i++) {
          const msg = allMessages[i];
          const timestamp = Date.now() + i; // Unique timestamp for each message

          console.log(`[Dela] Rendering message ${i+1}/${allMessages.length}:`, {
            role: msg.role,
            content: msg.content.substring(0, 50) + '...',
            createdAt: msg.createdAt,
            conversationId: msg.conversationId
          });

          if (msg.role === 'user') {
            this.conversation.startMessage(timestamp, {}, "human");
            this.conversation.appendMessage(timestamp, msg.content);
            this.conversation.finishMessage(timestamp);
          } else if (msg.role === 'assistant') {
            this.conversation.startMessage(timestamp, {}, "ai");
            this.conversation.appendMessage(timestamp, msg.content);
            this.conversation.finishMessage(timestamp);
          }
        }

        this.#hasLoadedHistory = true;
        this.#hasMessages = true;
        console.log(`[Dela] Successfully loaded and rendered ${allMessages.length} messages from ${conversations.length} conversation(s)`);
      } else {
        console.log('[Dela] No messages found in conversations');
        this.#hasLoadedHistory = false;
        this.#hasMessages = false;
      }

    } catch (error) {
      console.error('[Dela] Failed to load conversation history:', error);
      this.#hasLoadedHistory = false;
      this.#hasMessages = false;
    }
  }

  /**
   * TIP Integration: Load conversation history and display messages (single conversation)
   * This method is kept for backward compatibility
   */
  async #loadConversationHistory(conversationId) {
    try {
      console.log(`[Dela] Loading messages for conversation: ${conversationId}`);

      // Fetch messages
      const messages = await this.#client.getConversationMessages(conversationId);

      // TIP: Enhanced logging for Issue #2 diagnosis
      console.log(`[Dela] Raw messages received:`, messages);
      console.log(`[Dela] Message count: ${messages ? messages.length : 0}`);

      if (messages && messages.length > 0) {
        console.log(`[Dela] Loaded ${messages.length} messages`);

        // Display each message in chronological order
        for (let i = 0; i < messages.length; i++) {
          const msg = messages[i];
          const timestamp = Date.now() + i; // Unique timestamp for each message

          console.log(`[Dela] Rendering message ${i+1}/${messages.length}:`, {
            role: msg.role,
            content: msg.content.substring(0, 50) + '...',
            createdAt: msg.createdAt
          });

          if (msg.role === 'user') {
            // User message
            this.conversation.startMessage(timestamp, {}, "human");
            this.conversation.appendMessage(timestamp, msg.content);
            this.conversation.finishMessage(timestamp);

          } else if (msg.role === 'assistant') {
            // Assistant message
            this.conversation.startMessage(timestamp, {}, "ai");
            this.conversation.appendMessage(timestamp, msg.content);
            this.conversation.finishMessage(timestamp);
          }
        }

        this.#hasLoadedHistory = true;
        this.#hasMessages = true;  // Mark that we have messages
        console.log(`[Dela] Conversation history loaded successfully - ${messages.length} messages rendered`);

      } else {
        console.log('[Dela] No messages in conversation');
        this.#hasLoadedHistory = false;
        this.#hasMessages = false;  // No messages to show
      }

    } catch (error) {
      console.error('[Dela] Failed to load conversation history:', error);
      this.#hasLoadedHistory = false;
      this.#hasMessages = false;  // Error means no messages
    }
  }

  showConversation() {
    this.conversationTab.style.display = "flex";
  }

  hideConversation() {
    this.conversationTab.style.display = "none";
  }

  showDisclaimer() {
    this.disclaimerTab.style.display = "flex";
  }

  hideDisclaimer() {
    this.disclaimerTab.style.display = "none";
  }

  toggleExpand() {
    if (this.container.style.display === "flex") {
      this.selectTab("none");

      this.container.style.display = "none";
      // this.bar.style.display = "block";
      this.fab.style.display = "block";
    } else {
      this.container.style.display = "flex";
      this.fab.style.display = "none";

      this.selectTab(
        localStorage.getItem("dela-disclaimer-ack") !== null
          ? "conversation"
          : "disclaimer",
      );
    }
  }

  #keepalive() {
    const now = Date.now();

    if (
      this.socket &&
      this.socket.readyState === 1 &&
      now - this.#lastPingTime >= 27 * 1000 &&
      now - this.#lastMessageTime >= 27 * 1000 &&
      this.#lastMessageTime + this.#sessionTimeout > now
    ) {
      this.#lastPingTime = now;
      this.socket.send(
        JSON.stringify({
          type: "service",
          message: JSON.stringify({ event: "ping" }),
        }),
      );
    }
  }

  onerror(event) {
    const message =
      "Sorry, I'm having trouble with the connection - please try again."
        .split(" ")
        .reverse();

    const int = setInterval(() => {
      const word = message.pop() + " ";

      this.conversation.appendMessage(this.sessionStart, word);

      if (message.length <= 0) {
        this.conversation.finishMessage(this.sessionStart);
        clearInterval(int);
      }
    }, 80);

    console.error(event);

    this.prompt.disable("Connection error.");
  }

  onclose(event) {
    this.prompt.disable("Connection lost.");
  }

  /**
   * Display the welcome message with animated typing effect
   * @private
   */
  #showWelcomeMessage() {
    const message =
      "Hi! I'm Dela! I can help you with any questions related to DM Document content, just ask."
        .split(" ")
        .reverse();

    const int = setInterval(() => {
      const word = message.pop() + " ";

      this.conversation.appendMessage(this.sessionStart, word);

      if (message.length <= 0) {
        this.conversation.finishMessage(this.sessionStart);
        clearInterval(int);
      }
    }, 80);
  }

  onopen(event) {
    // TIP Integration: Only skip welcome message if we've loaded conversation history AND have messages
    // If conversation exists but is empty, still show welcome message
    if (this.#hasLoadedHistory && this.#hasMessages) {
      this.prompt.enable();
      return;
    }

    this.#showWelcomeMessage();
    this.prompt.enable();
  }

  async *ask(
    prompt,
    options = {
      contextId: undefined,
      taskId: undefined,
      template: "provide an extremely concise response of the following: ",
    },
  ) {
    if (!this.#client) {
      return;
    }

    this.prompt.disable("processing");

    const parts = [{ kind: "text", text: options.template + prompt }];

    let taskId = options.taskId;
    let ctxId = options.contextId ?? this.#contextId;
    const id = crypto.randomUUID();

    const streamParams = {
      message: {
        messageId: id,
        role: "user",
        parts: parts,
        kind: "message",
        taskId: this.#currenttask,
        contextId: ctxId,
        metadata: {
          token: this.getToken(),
        },
      },
    };

    const stream = this.#client.sendMessageStream(streamParams);
    for await (const event of stream) {
      console.log(event);

      switch (event.kind) {
        case "task": {
          if (event.status.state === "submitted") {
            taskId = event.taskId;
          }
          break;
        }
        case "status-update": {
          if (event.status.state === "working") {
            continue;
          }

          if (event.status.message.parts) {
            for (const part of event.status.message.parts) {
              if (part.kind !== "text") {
                continue;
              }

              yield part.text;
            }
          }

          if (event.final) {
            taskId = undefined;
            break;
          }
        }
        default: {
          break;
        }
      }
    }

    this.prompt.enable();
  }

  async onsenda2a(event) {
    this.prompt.disable("processing");

    const id = crypto.randomUUID();
    this.#lastMessageTime = id;

    this.conversation.startMessage(id, {});
    this.conversation.appendMessage(id, event.message, {
      audio: event.audio,
      files: event.files,
    });
    this.conversation.finishMessage(id);

    this.conversation.scrollTo({
      top: this.conversation.scrollHeight,
    });

    const parts = [{ kind: "text", text: event.message }];

    if (event.audio) {
      for (const clip of event.audio) {
        parts.push({
          kind: "file",
          file: {
            name: clip.name,
            mimeType: clip.type,
            /** The base64-encoded content of the file. */
            bytes: clip.base64,
          },
        });
      }
    }

    if (event.files) {
      for (const file of event.files) {
        parts.push({
          kind: "file",
          file: {
            name: file.name,
            mimeType: file.type,
            bytes: file.base64,
          },
        });
      }
    }

    const streamParams = {
      message: {
        messageId: id,
        role: "user",
        parts: parts,
        kind: "message",
        taskId: this.#currenttask,
        contextId: this.#contextId,
        metadata: {
          token: this.getToken(),
        },
      },
    };

    const stream = this.#client.sendMessageStream(streamParams);
    for await (const event of stream) {
      console.log(event);

      switch (event.kind) {
        case "task": {
          if (event.status.state === "submitted") {
            this.#currenttask = event.taskId;
          }

          //this.conversation.startMessage(event.id, { showFeedback: false }, "ai");
          break;
        }
        case "status-update": {
          //if (event.status.state === "working") {
          //  continue;
          //}

          if (event.status.message.parts) {
            for (const part of event.status.message.parts) {
              if (part.kind !== "text") {
                continue;
              }

              this.conversation.startMessage(
                event.status.message.messageId,
                { showFeedback: false },
                "ai",
              );
              this.conversation.appendMessage(
                event.status.message.messageId,
                part.text,
              );
              this.conversation.finishMessage(event.status.message.messageId);
            }
          }

          if (event.final) {
            this.#currenttask = undefined;
            break;
          }
        }
        default: {
          //this.conversation.finishMessage(event.taskId);
          break;
        }
      }

      this.conversation.scrollTo({
        top: this.conversation.scrollHeight,
      });
    }

    this.prompt.enable();
  }

  onsend(event) {
    this.prompt.disable("processing");

    if (event.message.startsWith("/")) {
      const cmd = event.message.split(" ")[0];
      switch (cmd) {
        case "/whoami": {
          const id = Date.now();
          this.#lastMessageTime = id;

          this.conversation.startMessage(id, {}, "service");
          this.conversation.appendMessage(
            id,
            JSON.stringify(this.#auth.identity, undefined, "\t"),
          );
          this.conversation.finishMessage(id);

          this.prompt.enable();

          return;
        }
        case "/clear": {
          this.conversation.clear();
          this.prompt.enable();

          return;
        }
        case "/mode": {
          const [_, mode] = event.message.split("/mode ");

          this.socket.send(
            JSON.stringify({
              type: "service",
              message: JSON.stringify({
                event: "chat_operation_mode",
                mode: mode,
              }),
            }),
          );

          const id = Date.now();
          this.#lastMessageTime = id;

          this.conversation.startMessage(id, {}, "service");
          this.conversation.appendMessage(
            id,
            JSON.stringify(mode, undefined, "\t"),
          );
          this.conversation.finishMessage(id);

          this.prompt.enable();

          return;
        }
      }
    }

    this.socket.send(
      JSON.stringify({
        message: event.message,
      }),
    );

    const id = Date.now();
    this.#lastMessageTime = id;

    this.conversation.startMessage(id, {});
    this.conversation.appendMessage(id, event.message);
    this.conversation.finishMessage(id);
  }

  onmessage(event) {
    const message = JSON.parse(event.data);

    if (message.type === "service") {
      return;
    }

    if (message.ack) {
      this.conversation.startMessage(message.ack, { showFeedback: true }, "ai");
    }

    if (message.message) {
      this.conversation.appendMessage(message.ref, message.message);
    }

    if (message.finished) {
      this.conversation.finishMessage(message.ref);
      this.prompt.enable();
    }

    this.conversation.scrollTo({
      top: this.conversation.scrollHeight,
    });
  }

  onfeedback(event) {
    this.socket.send(
      JSON.stringify({
        type: "service",
        message: JSON.stringify({
          event: "feedback",
          score: event.message.score,
          originalMessageId: event.message.originalMessageId,
        }),
      }),
    );
  }

  async clearChat() {
    try {
      // Clear UI first (immediate user feedback)
      this.conversation.clear();

      // Delete ALL conversations for this user from backend
      console.log(`[Dela] Deleting ALL conversations for current user`);

      await this.#client.deleteConversation();

      console.log(`[Dela] All conversations deleted successfully from backend`);

      // Generate new conversation ID for next message
      this.#contextId = crypto.randomUUID();
      console.log(`[Dela] New conversation ID generated: ${this.#contextId}`);

      // Reset conversation state
      this.#hasLoadedHistory = false;
      this.#hasMessages = false;

      // Start new AI message bubble for welcome message
      this.sessionStart = Date.now();
      this.conversation.startMessage(this.sessionStart, {}, "ai");

      // Show welcome message after clearing (provides welcoming starting point)
      this.#showWelcomeMessage();
      console.log('[Dela] Welcome message restored after chat clear');

    } catch (error) {
      console.error('[Dela] Failed to delete conversations from backend:', error);

      // Show user-friendly error message
      // Note: UI is already cleared, so we warn that backend sync failed
      console.warn('[Dela] Chat cleared locally but may reappear on page refresh');

      // Still generate new conversation ID to prevent user from adding to deleted conversation
      this.#contextId = crypto.randomUUID();

      // Reset state flags
      this.#hasLoadedHistory = false;
      this.#hasMessages = false;

      // Start new AI message bubble for welcome message
      this.sessionStart = Date.now();
      this.conversation.startMessage(this.sessionStart, {}, "ai");

      // Still show welcome message even if backend delete failed
      this.#showWelcomeMessage();
    }
  }

  showClearChatDialog() {
    if (this.clearChatDialog) {
      this.clearChatDialog.style.display = "flex";
    }
  }

  hideClearChatDialog() {
    if (this.clearChatDialog) {
      this.clearChatDialog.style.display = "none";
    }
  }

  showInfoDialog() {
    if (this.infoDialog) {
      this.infoDialog.style.display = "flex";
    }
  }

  hideInfoDialog() {
    if (this.infoDialog) {
      this.infoDialog.style.display = "none";
    }
  }
}

window.customElements.define("deltek-assistant", Assistant);
