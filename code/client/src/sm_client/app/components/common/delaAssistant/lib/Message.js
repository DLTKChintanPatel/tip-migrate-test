import { default as DomPurify } from "https://unpkg.com/dompurify@3.2.6/dist/purify.es.mjs";
import * as Marked from "https://unpkg.com/marked@15.0.12/lib/marked.esm.js";
import { formatFileSize } from "./formatFileSize.js";

export class Message extends HTMLElement {
  hasContent = false;
  isScript = false;
  contentType = "unknown";

  data = "";

  constructor() {
    super();

    this.root = this.attachShadow({ mode: "open" });

    this.content = document.createElement("div");
    this.content.setAttribute("localization-key", "message");
    this.content.innerText = this.typings;
    this.root.append(this.content);

    this.styles = document.createElement("link");
    this.styles.setAttribute("rel", "stylesheet");
    this.styles.setAttribute("href", new URL("./Message.css", import.meta.url));
    this.root.appendChild(this.styles);
  }

  typings = ".";

  typing() {
    if (this.hasContent) {
      return;
    }

    this.typings = Array(this.typings.length + 1)
      .fill(".")
      .join("");

    if (this.typings.length > 5) {
      this.typings = ".";
    }

    this.content.innerText = this.typings;
  }

  #thinking(message) {
    const tokens = message.split(" ").reverse();

    let ellipses = ".";

    const intv = setInterval(() => {
      if (tokens.length > 0) {
        this.content.innerText += tokens.pop() + " ";
      } else {
        const prevlen = ellipses.length;
        ellipses = Array(prevlen + 1)
          .fill(".")
          .join("");

        this.content.innerText =
          this.content.innerText.substring(
            0,
            this.content.innerText.length - prevlen,
          ) + ellipses;

        if (ellipses.length > 5) {
          ellipses = ".";
          this.content.innerText =
            this.content.innerText.substring(
              0,
              this.content.innerText.length - (prevlen + 1),
            ) + ellipses;
        }
      }
    }, 120);

    return (mesg) => {
      clearInterval(intv);
      this.content.innerText = mesg;
    };
  }

  startMessage(time) {
    this.hasContent = false;
    this.tick = setInterval(this.typing.bind(this), 120);
  }

  updateMessage(val, metadata) {
    if (!this.hasContent) {
      this.data = "";
      this.content.innerHTML = "";
      clearInterval(this.tick);
      this.hasContent = true;
    }

    //const token = JSON.parse(val);

    this.data += val; //.content[0].text;

    if (!this.isScript && this.contentType === "unknown") {
      if (this.data === "```") {
        this.isScript = true;
        this.finishThinking = this.#thinking(
          "Ok, give me a moment to put this together",
        );
      } else {
        this.contentType = "text";
      }

      if (
        this.isScript &&
        this.data.length > 3 &&
        this.data.startsWith("```")
      ) {
        this.contentType = this.data.split("\n")[0].substring(3);
      }
    }

    if (!this.isScript) {
      this.content.innerHTML = DomPurify.sanitize(
        Marked.parse(this.data, {
          breaks: true,
          gfm: true,
          silent: true,
        }),
      );
    }

    if (metadata) {
      if (metadata.audio && metadata.audio.length > 0) {
        const list = document.createElement("ol");
        list.classList.add("audioclips");
        this.content.appendChild(list);

        for (const clip of metadata.audio) {
          const item = document.createElement("li");
          const audio = document.createElement("audio");
          audio.controls = true;
          audio.src = window.URL.createObjectURL(clip.data);
          item.appendChild(audio);

          list.appendChild(item);
        }
      }

      if (metadata.files && metadata.files.length > 0) {
        const list = document.createElement("ol");
        list.classList.add("attachments");
        this.content.appendChild(list);

        for (const file of metadata.files) {
          const item = document.createElement("li");

          const name = document.createElement("span");
          name.classList.add("filename");
          name.textContent = file.name;
          item.title = file.name;
          item.appendChild(name);

          const attributes = document.createElement("div");
          attributes.classList.add("attributes");
          item.appendChild(attributes);

          const size = document.createElement("span");
          size.classList.add("filesize");
          size.textContent = formatFileSize(file.size);
          attributes.appendChild(size);

          const download = document.createElement("button");
          download.classList.add("filedownload");
          attributes.appendChild(download);

          download.addEventListener("click", () => {
            const link = document.createElement("a");
            link.href = URL.createObjectURL(file);
            link.download = file.name;
            link.target = "_blank";
            link.click();
          });

          list.appendChild(item);
        }
      }
    }
  }

  async finishMessage() {
    if (!this.isScript) {
      return;
    }

    const lines = this.data.split("\n");
    let inScript = false;
    let inDescription = false;
    const script = [];
    const description = [];

    for (const line of lines) {
      if (inDescription) {
        description.push(line);
        continue;
      }

      if (inScript) {
        if (line === "```") {
          inScript = false;
          inDescription = true;
          continue;
        }

        script.push(line);
      } else if (line.startsWith("```javascript")) {
        inScript = true;
      }
    }

    console.log(script);

    const { default: CustomElement } = await import(
      `data:text/javascript;base64,${btoa(script.join("\n"))}`
    );

    const whiteboard = document.getElementById("whiteboard");
    whiteboard.innerHTML = "";

    const tag = `dela-dyn-${self.crypto.randomUUID()}`;

    customElements.define(tag, CustomElement);

    const el = document.createElement(tag);
    whiteboard.appendChild(el);

    this.finishThinking(description.join("\n") || "Done");
  }
}

window.customElements.define("deltek-assistant-message", Message);
