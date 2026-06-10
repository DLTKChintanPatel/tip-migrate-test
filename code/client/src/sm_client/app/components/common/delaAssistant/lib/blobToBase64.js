export async function blobToBase64(blob) {
  const burl = await blobToBase64Url(blob);

  return burl.split(",")[1];
}

export async function blobToBase64Url(blob) {
  return new Promise((resolve) => {
    const fr = new FileReader();
    fr.addEventListener("loadend", () => {
      resolve(fr.result);
    });
    fr.readAsDataURL(blob);
  });
}
