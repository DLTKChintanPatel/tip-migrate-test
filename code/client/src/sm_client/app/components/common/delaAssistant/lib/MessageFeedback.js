export class FeedbackEvent extends Event {
  constructor(message, options = { bubbles: true, composed: true }) {
    super("feedback", options);
    this.message = message;
  }
}

export class MessageFeedback extends HTMLElement {
  constructor() {
    super();

    this.root = this.attachShadow({ mode: "open" });
    this.feedbackOptions = {
      good: 1.0,
      bad: -1.0,
      neutral: 0,
    };
    this.state = { feedbackSelected: this.feedbackOptions.neutral };
    this.thumbUpSvg = {
      outline: "hand-thumb-up-outline.svg",
      solid: "hand-thumb-up-solid.svg",
    };
    this.thumbDownSvg = {
      outline: "hand-thumb-down-outline.svg",
      solid: "hand-thumb-down-solid.svg",
    };
  }

  connectedCallback() {
    this.styles = document.createElement("link");
    this.styles.setAttribute("rel", "stylesheet");
    this.styles.setAttribute(
      "href",
      new URL("./MessageFeedback.css", import.meta.url),
    );
    this.root.appendChild(this.styles);

    this.container = document.createElement("div");
    this.container.setAttribute("localization-key", "message-feedback");
    this.container.classList.add("message-feedback-container");

    this.thumbUpButton = document.createElement("button");
    this.thumbDownButton = document.createElement("button");

    this.id = this.getAttribute("id");

    this.initButtons();

    this.root.append(this.container);
  }

  async initButtons() {
    const [thumbUpButton, thumbDownButton] = await Promise.all([
      this.initButton(
        this.thumbUpButton,
        this.thumbUpSvg.outline,
        this.thumbUpSvg.solid,
        this.feedbackOptions.good,
      ),
      this.initButton(
        this.thumbDownButton,
        this.thumbDownSvg.outline,
        this.thumbDownSvg.solid,
        this.feedbackOptions.bad,
      ),
    ]);
    this.container.appendChild(thumbUpButton);
    this.container.appendChild(thumbDownButton);

    requestAnimationFrame(() => {
      thumbUpButton.classList.add("visible");
      thumbDownButton.classList.add("visible");
    });
  }

  async initButton(button, outlineIcon, solidIcon, score) {
    const data = await fetch(
      new URL(`./heroicons/${outlineIcon}`, import.meta.url),
    );
    button.innerHTML = await data.text();
    button.addEventListener("click", () =>
      this.onClick(button, outlineIcon, solidIcon, score),
    );
    return button;
  }

  onClick(button, outlineIcon, solidIcon, score) {
    if (this.state.feedbackSelected === score) {
      this.state.feedbackSelected = this.feedbackOptions.neutral;
      this.updateButton(button, outlineIcon);
    } else {
      this.state.feedbackSelected = score;
      this.updateButton(button, solidIcon);

      if (score === this.feedbackOptions.good) {
        this.updateButton(this.thumbDownButton, "hand-thumb-down-outline.svg");
      } else {
        this.updateButton(this.thumbUpButton, "hand-thumb-up-outline.svg");
      }
    }

    this.dispatchEvent(
      new FeedbackEvent(
        { score: this.state.feedbackSelected, originalMessageId: this.id },
        { bubbles: true, composed: true },
      ),
    );
  }

  updateButton(button, icon) {
    fetch(new URL(`./heroicons/${icon}`, import.meta.url))
      .then((response) => response.text())
      .then((data) => {
        button.innerHTML = data;
      });
  }
}

window.customElements.define(
  "deltek-assistant-message-feedback",
  MessageFeedback,
);
