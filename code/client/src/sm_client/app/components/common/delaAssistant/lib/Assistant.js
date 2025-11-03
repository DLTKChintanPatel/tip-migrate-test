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
    this.disclaimerLink.innerHTML = "<span></span> Disclaimer";
    this.disclaimerLink.addEventListener("click", () =>
      this.selectTab("disclaimer"),
    );
    this.header.append(this.disclaimerLink);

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

    this.conversation.startMessage(this.sessionStart, {}, "ai");

    let tokens;

    try {
      this.#client = new A2AClient(this.getEndpoint(), async () => {
        return {
          Authorization: `Bearer ${this.getToken()}`,
        };
      });
      this.#contextId = crypto.randomUUID();
    } catch (err) {
      return this.onerror(err);
    }

    //if (!tokens.access_token) {
    //  return this.onerror(tokens.error);
    // }

    //this.conversation.setAvatar(this.#auth.identity.given_name[0] + this.#auth.identity.family_name[0]);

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

  onopen(event) {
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
}

window.customElements.define("deltek-assistant", Assistant);
