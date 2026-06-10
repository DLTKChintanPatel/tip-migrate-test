export class Avatar extends HTMLElement {
  #container;

  constructor() {
    super();

    this.root = this.attachShadow({ mode: "open" });
  }

  connectedCallback() {
    this.styles = document.createElement("link");
    this.styles.setAttribute("rel", "stylesheet");
    this.styles.setAttribute("href", new URL("./Avatar.css", import.meta.url));
    this.root.appendChild(this.styles);

    this.container = document.createElement("div");
    this.container.classList.add("avatar");

    const imgsrc = this.getAttribute("src");

    if (imgsrc) {
      this.container.classList.add("img");
      const img = document.createElement("img");
      img.src = imgsrc;
      this.container.appendChild(img);
    } else {
      this.container.classList.add("txt");
      this.container.innerText = this.getAttribute("value") ?? "?";
    }

    this.root.appendChild(this.container);
  }
}

window.customElements.define("deltek-assistant-avatar", Avatar);
