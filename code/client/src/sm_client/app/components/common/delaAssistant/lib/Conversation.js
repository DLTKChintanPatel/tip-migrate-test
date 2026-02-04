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

    // Suggested questions section
    this.suggestedSection = document.createElement("div");
    this.suggestedSection.setAttribute("class", "suggested-section");
    this.suggestedSection.style.display = "none"; // Initially hidden

    const suggestedHeader = document.createElement("div");
    suggestedHeader.setAttribute("class", "suggested-header");
    suggestedHeader.innerText = "Suggested:";
    this.suggestedSection.append(suggestedHeader);

    const suggestedQuestions = document.createElement("div");
    suggestedQuestions.setAttribute("class", "suggested-questions");

    const questions = [
      "What's the updated process for handling returned material?",
      "What documentation is required when material doesn't meet spec?",
      "What PPE is required for working with chemical etchants?"
    ];

    questions.forEach(question => {
      const questionBtn = document.createElement("button");
      questionBtn.setAttribute("class", "suggested-question");
      questionBtn.innerText = question;
      questionBtn.addEventListener("click", () => {
        this.dispatchEvent(new CustomEvent("suggested-click", { detail: { question } }));
      });
      suggestedQuestions.append(questionBtn);
    });

    this.suggestedSection.append(suggestedQuestions);
    this.container.append(this.suggestedSection);
  }

  setAvatar(value) {
    this.#avatar = value;
  }

  clear() {
    this.list.innerHTML = "";

    this.messages.clear();

    // Hide suggested questions when chat is cleared (they'll reappear after AI's first message)
    if (this.suggestedSection) {
      this.suggestedSection.style.display = "none";
    }
  }

  startMessage(id, { showFeedback }, who = "human") {
    // Hide suggested questions when first HUMAN message is sent (not AI messages)
    if (this.suggestedSection && who === "human") {
      this.suggestedSection.style.display = "none";
    }

    const item = document.createElement("li");
    item.setAttribute("class", who);

    const avatar = document.createElement("deltek-assistant-avatar");
    avatar.setAttribute("src", new URL("./avatar_dela.svg", import.meta.url));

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
        new URL("./avatar_dela.svg", import.meta.url),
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

    // Show suggested questions after the first AI message (when list has only 1 item - the AI welcome)
    if (this.suggestedSection && this.list.children.length === 1) {
      this.suggestedSection.style.display = "block";
    }
  }
}

window.customElements.define("deltek-assistant-conversation", Conversation);
