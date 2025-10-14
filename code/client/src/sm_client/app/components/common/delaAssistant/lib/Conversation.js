export class Conversation extends HTMLElement {
  #avatar = "?";

  messages = new Map();

  constructor() {
    super();

    this.root = this.attachShadow({ mode: "open" });

    this.styles = document.createElement("link");
    this.styles.setAttribute("rel", "stylesheet");
    this.styles.setAttribute(
      "href",
      new URL("./Conversation.css", import.meta.url),
    );
    this.root.appendChild(this.styles);

    this.container = document.createElement("div");
    this.root.append(this.container);

    this.list = document.createElement("ul");
    this.container.append(this.list);
  }

  setAvatar(value) {
    this.#avatar = value;
  }

  clear() {
    this.list.innerHTML = "";

    this.messages.clear();
  }

  startMessage(id, { showFeedback }, who = "human") {
    const item = document.createElement("li");
    item.setAttribute("class", who);

    const avatar = document.createElement("deltek-assistant-avatar");
    avatar.setAttribute("src", new URL("../avatar_dela.svg", import.meta.url));

    const messageContainer = document.createElement("div");
    messageContainer.setAttribute("class", "message-container");

    const message = document.createElement("deltek-assistant-message");
    const messageFeedback = document.createElement(
      "deltek-assistant-message-feedback",
    );
    messageFeedback.setAttribute("id", id);

    if (who === "human") {
      item.append(messageContainer);
      messageContainer.append(message);
      avatar.setAttribute("value", this.#avatar);
      item.append(avatar);
    } else {
      avatar.setAttribute(
        "src",
        new URL("../avatar_dela.svg", import.meta.url),
      );
      item.append(avatar);
      item.append(messageContainer);
      messageContainer.append(message);
      showFeedback && messageContainer.append(messageFeedback);
    }

    this.messages.set(id, message);
    message.startMessage(Date.now());

    this.list.append(item);
  }

  appendMessage(id, content, metadata) {
    if (!this.messages.has(id)) {
      return;
    }

    const message = this.messages.get(id);
    message.updateMessage(content, metadata);
  }

  finishMessage(id) {
    if (!this.messages.has(id)) {
      return;
    }

    const message = this.messages.get(id);
    message.finishMessage();
  }
}

window.customElements.define("deltek-assistant-conversation", Conversation);
