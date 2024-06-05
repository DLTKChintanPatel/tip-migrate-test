export interface ClipboardLinkParams {
    state        : string;
    snKey        : string;
    snValue      : string;
    businessUnit : string;
}

export function copyLinkToClipboard(urlParams: ClipboardLinkParams) {
    const link = window.location.href;
    const split = link.split("/", 3);
    let clipboardLink = "%http%//%url%/TipQAWeb/views/home.html?state=%state%&%snKey%=%snValue%&businessUnit=%bu%";
    clipboardLink = clipboardLink.replace("%http%", split[0]);
    clipboardLink = clipboardLink.replace("%url%", split[2]);
    clipboardLink = clipboardLink.replace("%state%", urlParams.state);
    clipboardLink = clipboardLink.replace("%snKey%", urlParams.snKey);
    clipboardLink = clipboardLink.replace("%snValue%", urlParams.snValue);
    clipboardLink = clipboardLink.replace("%bu%", urlParams.businessUnit);
    const textArea = document.createElement("textarea");
    document.body.appendChild(textArea);
    textArea.value = clipboardLink;
    textArea.select();
    document.execCommand("copy");
    document.body.removeChild(textArea);
}