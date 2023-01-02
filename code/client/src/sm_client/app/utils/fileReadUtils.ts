

export function getSerialsFromFile() {
    return new Promise((resolve, reject) => {
        let getSerialsFromFileElem = document.createElement("INPUT");
        getSerialsFromFileElem.setAttribute('type', 'file');
        getSerialsFromFileElem.setAttribute('accept', '.txt,.TXT');
        getSerialsFromFileElem.addEventListener('change', (evt) => {
            getSerialsFromFileElem.remove();
            let fileRef = (evt.target as HTMLInputElement).files[0];
            if (fileRef) {
                if ((fileRef.name.indexOf('.txt') == fileRef.name.length - 4) || (fileRef.name.indexOf('.TXT') == fileRef.name.length - 4)) {
                    let reader = new FileReader();
                    reader.onload = (evt1) => {
                        resolve((evt1.target.result as string).match(/[^\r\n\t]+/g).map(line => line.trim()).filter(line => line.length > 0));
                    };
                    reader.readAsText(fileRef, 'utf-8');
                } else {
                    reject(this.getVariMessage('PLEASE_SELECT_A_TXT_FILE'));
                }
            } else {
                resolve([]);
            }
        }, false);
        getSerialsFromFileElem.click();
    });
}