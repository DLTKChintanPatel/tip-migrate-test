import { blobToBase64 } from "./blobToBase64.js";
import { MAX_FILE_SIZE, formatFileSize } from "./formatFileSize.js";

export class SendEvent extends Event {
  constructor(message, audio, files) {
    super("send");

    this.message = message;
    this.audio = audio;
    this.files = files;
  }
}

export class Prompt extends HTMLElement {
  #connectingAnim;
  // DISABLED: File upload removed per Product Management directive (Feb 2026)
  // Dela must be trained exclusively via DMS batch indexing
  // #attachments;

  constructor() {
    super();

    // DISABLED: File upload removed per Product Management directive (Feb 2026)
    // this.#attachments = new Map();
    this.#audiobuffer = [];
    this.#audioclips = new Map();

    this.root = this.attachShadow({ mode: "open" });

    this.styles = document.createElement("link");
    this.styles.setAttribute("rel", "stylesheet");
    this.styles.setAttribute("href", new URL("./Prompt.css", import.meta.url));
    this.root.appendChild(this.styles);

    this.container = document.createElement("div");
    this.container.setAttribute("id", "prompt");
    this.root.appendChild(this.container);

    this.wrapper = document.createElement("div");
    this.wrapper.classList.add("wrapper");
    this.container.appendChild(this.wrapper);

    this.input = document.createElement("textarea");
    this.input.setAttribute("id", "prompt-text");
    this.input.setAttribute("localization-key", "prompt");
    this.wrapper.appendChild(this.input);

    this.input.addEventListener("keyup", this.onenter.bind(this));

    this.audioclips = document.createElement("div");
    this.audioclips.classList.add("audioclips");
    this.wrapper.appendChild(this.audioclips);

    // DISABLED: File attachments UI removed per Product Management directive (Feb 2026)
    // Dela must be trained exclusively via DMS batch indexing
    /*
    this.attachments = document.createElement("div");
    this.attachments.classList.add("attachments");
    this.wrapper.appendChild(this.attachments);
    */

    this.actions = document.createElement("div");
    this.actions.classList.add("actions");
    this.wrapper.appendChild(this.actions);

    this.microphone = document.createElement("button");
    this.microphone.classList.add("microphone");
    this.actions.appendChild(this.microphone);

    // DISABLED: Camera capture removed per Product Management directive (Feb 2026)
    /*
    this.camera = document.createElement("button");
    this.camera.classList.add("camera");
    this.actions.appendChild(this.camera);
    */

    // DISABLED: File upload button removed per Product Management directive (Feb 2026)
    /*
    this.attach = document.createElement("label");
    this.attach.classList.add("attach");
    this.attach.setAttribute("for", "inputfile");
    this.actions.appendChild(this.attach);

    this.inputfile = document.createElement("input");
    this.inputfile.classList.add("inputfile");
    this.inputfile.name = "inputfile";
    this.inputfile.id = "inputfile";
    this.inputfile.setAttribute("type", "file");
    this.inputfile.setAttribute("multiple", "multiple");
    this.inputfile.setAttribute(
      "accept",
      ".doc,.docx,.xml,application/rtf,text/plain,text/html,text/css,application/json,application/javascript,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document,application/vnd.openxmlformats-officedocument.presentationml.presentation",
    );
    this.actions.appendChild(this.inputfile);
    */

    this.send = document.createElement("button");
    this.send.classList.add("send");
    this.actions.appendChild(this.send);

    this.clear = document.createElement("span");
    this.clear.classList.add("clear");
    this.wrapper.appendChild(this.clear);

    this.send.addEventListener("click", this.onsend.bind(this));

    // DISABLED: File input event listener removed (Feb 2026)
    // this.inputfile.addEventListener("change", this.attachfiles.bind(this));

    this.microphone.addEventListener(
      "pointerdown",
      this.startaudiocapture.bind(this),
    );
    this.microphone.addEventListener("pointerup", () => {
      const now = Date.now();

      if (now - this.#audioclipcurrent > 300) {
        this.stopaudiocapture();
      }
    });

    // DISABLED: Camera capture functionality removed per Product Management directive (Feb 2026)
    /*
    this.camera.addEventListener("click", async () => {
      let stream = await navigator.mediaDevices.getUserMedia({
        audio: false,
        video: {
          width: { ideal: 1280 },
          height: { ideal: 720 },
          resizeMode: "crop-and-scale",
          facingMode: "environment",
        },
      });

      const captureContainer = document.createElement("div");
      captureContainer.style.position = "absolute";
      captureContainer.style.zIndex = "10000";
      captureContainer.style.top = "0";
      captureContainer.style.left = "0";
      captureContainer.style.width = "100dvw";
      captureContainer.style.height = "100dvh";
      captureContainer.style.backgroundColor = "rgba(0, 0, 0, 0.4)";
      captureContainer.style.backdropFilter = "blur(10px)";

      let video = document.createElement("video");
      video.style.width = "100%";
      video.style.height = "100%";
      video.srcObject = stream;
      video.onloadedmetadata = () => {
        video.play();
      };
      captureContainer.appendChild(video);

      const photo = document.createElement("canvas");
      photo.width = 1280;
      photo.height = 720;
      photo.style.width = "100%";
      photo.style.height = "100%";
      const context = photo.getContext("2d");

      const captureButton = document.createElement("button");
      captureButton.innerText = "Capture";
      captureButton.style.position = "absolute";
      captureButton.style.bottom = "128px";
      captureButton.style.left = "50%";
      captureButton.style.width = "64px";
      captureButton.style.height = "64px";
      captureButton.style.borderRadius = "32px";
      captureButton.style.border = "solid 2px rgba(0, 0, 0, 0.4)";
      captureButton.style.backgroundColor = "white";

      const cancelButton = document.createElement("button");
      cancelButton.innerText = "X";
      cancelButton.style.position = "absolute";
      cancelButton.style.top = "16px";
      cancelButton.style.right = "16px";
      cancelButton.style.width = "32px";
      cancelButton.style.height = "32px";
      cancelButton.style.borderRadius = "32px";
      cancelButton.style.border = "solid 2px rgba(0, 0, 0, 0.4)";
      cancelButton.style.backgroundColor = "grey";
      cancelButton.style.color = "white";

      const saveButton = document.createElement("button");
      saveButton.innerText = "Save";
      saveButton.style.position = "absolute";
      saveButton.style.bottom = "128px";
      saveButton.style.left = "66%";
      saveButton.style.width = "64px";
      saveButton.style.height = "64px";
      saveButton.style.borderRadius = "32px";
      saveButton.style.border = "solid 2px rgba(0, 0, 0, 0.4)";
      saveButton.style.backgroundColor = "rgba(0, 200, 100)";
      saveButton.style.color = "white";

      const retryButton = document.createElement("button");
      retryButton.innerText = "Retake";
      retryButton.style.position = "absolute";
      retryButton.style.bottom = "128px";
      retryButton.style.left = "33%";
      retryButton.style.width = "64px";
      retryButton.style.height = "64px";
      retryButton.style.borderRadius = "32px";
      retryButton.style.border = "solid 2px rgba(0, 0, 0, 0.4)";
      retryButton.style.backgroundColor = "rgba(200, 0, 100)";
      retryButton.style.color = "white";

      captureButton.addEventListener("click", () => {
        context.drawImage(video, 0, 0, photo.width, photo.height);
        const dataUrl = photo.toDataURL("image/png");
        photo.setAttribute("src", dataUrl);
        captureContainer.removeChild(video);
        captureContainer.removeChild(captureButton);
        captureContainer.appendChild(photo);
        captureContainer.appendChild(saveButton);
        captureContainer.appendChild(retryButton);
      });

      saveButton.addEventListener("click", () => {
        const dataUrl = photo.getAttribute("src");
        const file = {
          name: new Date().toISOString(),
          type: "image/png",
          base64: dataUrl.split(",")[1],
          size: 921600,
        };
        this.#attachments.set(file.name, file);

        captureContainer.removeChild(photo);
        captureContainer.removeChild(saveButton);
        captureContainer.removeChild(retryButton);
        document.body.removeChild(captureContainer);

        stream.getTracks().forEach((track) => {
          track.stop();
        });
        stream = null;

        this.updateattachments();
      });

      retryButton.addEventListener("click", () => {
        captureContainer.removeChild(photo);
        captureContainer.removeChild(saveButton);
        captureContainer.removeChild(retryButton);
        captureContainer.appendChild(video);
        captureContainer.appendChild(captureButton);
        video.play();
      });

      cancelButton.addEventListener("click", () => {
        try {
          captureContainer.removeChild(photo);
        } catch (e) {}
        try {
          captureContainer.removeChild(saveButton);
        } catch (e) {}
        try {
          captureContainer.removeChild(retryButton);
        } catch (e) {}
        try {
          captureContainer.removeChild(video);
        } catch (e) {}
        try {
          captureContainer.removeChild(captureButton);
        } catch (e) {}

        try {
          stream.getTracks().forEach((track) => {
            track.stop();
          });
          stream = null;
        } catch (e) {}

        try {
          document.body.removeChild(captureContainer);
        } catch (e) {}
      });

      captureContainer.appendChild(captureButton);
      captureContainer.appendChild(cancelButton);

      document.body.appendChild(captureContainer);
    });
    */
  }

  #connectingAnimTick() {
    // 10240 - 10303 // 63
    const code = (Date.now() % 63) + 10240;

    this.input.setAttribute("placeholder", String.fromCharCode(code));
  }

  #startAnim() {
    this.input.value = "";
    this.input.setAttribute("placeholder", "");
    this.#connectingAnim = setInterval(() => {
      this.#connectingAnimTick();
    }, 500);
  }

  #stopAnim() {
    clearInterval(this.#connectingAnim);
    this.input.setAttribute("placeholder", "Ask Dela ...");
  }

  disable(reason = "connecting") {
    this.input.disabled = true;
    this.send.disabled = true;

    if (reason === "connecting") {
      this.#startAnim();
      this.input.setAttribute("title", "Attempting to connect...");
    } else if (reason === "processing") {
      this.#startAnim();
      this.input.setAttribute("title", "Dela is analyzing your question...");
    } else {
      clearInterval(this.#connectingAnim);
      this.input.setAttribute("placeholder", "⚠");
      this.input.setAttribute("title", reason);
    }
  }

  enable() {
    this.input.disabled = false;
    this.send.disabled = false;
    this.#stopAnim();
    this.input.setAttribute("title", "Type in your question.");
    this.input.focus();
  }

  onenter(event) {
    if (event.key === "Enter") {
      this.onsend();
    }
  }

  onsend() {
    // DISABLED: File upload removed (Feb 2026) - removed this.#attachments.size check
    if (
      this.input.value ||
      this.#audioclips.size > 0
      // || this.#attachments.size > 0  // DISABLED: No longer checking for file attachments
    ) {
      this.dispatchEvent(
        new SendEvent(
          this.input.value,
          Array.from(this.#audioclips.values()),
          []  // DISABLED: Always send empty file array (was: Array.from(this.#attachments.values()))
        ),
      );
      this.input.value = "";
      this.#audioclips.clear();
      // this.#attachments.clear();  // DISABLED: No longer managing file attachments

      this.updateaudioclips();
      // this.updateattachments();  // DISABLED: No longer updating attachment display
    }
  }

  // DISABLED: File attachment methods removed per Product Management directive (Feb 2026)
  // Dela must be trained exclusively via DMS batch indexing
  /*
  async attachfiles() {
    const files = this.inputfile.files;

    for (const file of files) {
      file.base64 = await blobToBase64(file);
      this.#attachments.set(file.name, file);
    }

    this.updateattachments();
  }

  updateattachments() {
    while (this.attachments.firstChild) {
      this.attachments.removeChild(this.attachments.firstChild);
    }

    if (this.#attachments.size > 0) {
      this.attachments.classList.add("visible");
    } else {
      this.attachments.classList.remove("visible");
    }

    const list = document.createElement("ol");

    for (const file of this.#attachments.values()) {
      const item = document.createElement("li");

      const name = document.createElement("span");
      name.classList.add("filename");
      name.textContent = file.name;
      item.title = file.name;
      item.appendChild(name);

      if (file.size > MAX_FILE_SIZE) {
        item.classList.add("error");
        item.title = `File exceeds maximum ${formatFileSize(MAX_FILE_SIZE)}`;
      }

      const attributes = document.createElement("div");
      attributes.classList.add("attributes");
      item.appendChild(attributes);

      const size = document.createElement("span");
      size.classList.add("filesize");
      size.textContent = formatFileSize(file.size);
      attributes.appendChild(size);

      const remove = document.createElement("button");
      remove.classList.add("fileremove");
      attributes.appendChild(remove);

      remove.addEventListener("click", () => {
        this.#attachments.delete(file.name);

        this.updateattachments();
      });

      list.appendChild(item);
    }

    this.attachments.appendChild(list);
  }
  */

  #recorder;
  #audioclipcurrent;
  #audiobuffer;
  #audioclips;

  async startaudiocapture() {
    if (!this.#recorder) {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      this.#recorder = new MediaRecorder(stream);
      this.#recorder.addEventListener("dataavailable", (e) => {
        this.#audiobuffer.push(e.data);
      });
      this.#recorder.addEventListener("stop", async (e) => {
        this.microphone.classList.remove("recording");
        const name = this.#audioclipcurrent;
        this.#audioclipcurrent = undefined;
        const data = new Blob(this.#audiobuffer, {
          type: this.#recorder.mimeType,
        });
        this.#audioclips.set(name, {
          name: name,
          state: this.#recorder.state,
          data: data,
          base64: await blobToBase64(data),
        });
        this.#audiobuffer = [];

        this.updateaudioclips();
      });
    } else if (this.#recorder.state === "recording") {
      this.stopaudiocapture();
      return;
    }

    this.#audioclipcurrent = Date.now();
    this.#recorder.start();

    this.#audioclips.set(this.#audioclipcurrent, {
      name: this.#audioclipcurrent,
      state: this.#recorder.state,
      data: null,
    });

    this.microphone.classList.add("recording");

    this.updateaudioclips();
  }

  stopaudiocapture() {
    if (!this.#recorder || this.#recorder.state !== "recording") {
      return;
    }

    this.#recorder.stop();
  }

  updateaudioclips() {
    while (this.audioclips.firstChild) {
      this.audioclips.removeChild(this.audioclips.firstChild);
    }

    if (this.#audioclips.size > 0) {
      this.audioclips.classList.add("visible");
    } else {
      this.audioclips.classList.remove("visible");
    }

    const list = document.createElement("ol");

    for (const [clipname, clip] of this.#audioclips.entries()) {
      const item = document.createElement("li");

      if (clip.data) {
        const audio = document.createElement("audio");
        audio.controls = true;
        audio.src = window.URL.createObjectURL(clip.data);
        item.appendChild(audio);

        const attributes = document.createElement("div");
        attributes.classList.add("attributes");
        item.appendChild(attributes);

        const remove = document.createElement("button");
        remove.classList.add("audioclipdelete");
        attributes.appendChild(remove);

        remove.addEventListener("click", () => {
          this.#audioclips.delete(clipname);

          this.updateaudioclips();
        });
      } else {
        const listening = document.createElement("div");
        item.classList.add("listening");
        item.appendChild(listening);
      }

      list.appendChild(item);
    }

    this.audioclips.appendChild(list);
    if (list && list.lastChild) {
      list.lastChild.scrollIntoView();
    }
  }
}

window.customElements.define("deltek-assistant-prompt", Prompt);
