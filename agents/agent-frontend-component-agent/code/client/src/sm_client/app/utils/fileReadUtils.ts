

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

export function upload(start: number, end: number, temp_end: number, content: string, uploading_file: File): Promise<string> {
    var BYTES_PER_CHUNK = 1000 * 1024;
    if (start < end) {
        var chunk = uploading_file.slice(start, temp_end);
        var reader = new FileReader();
        reader.readAsArrayBuffer(chunk);
        return new Promise<string>((resolve) => {
            reader.onload = (e) => {
                if (e.target.readyState == 2) {
                    var bytes = new Uint8Array(e.target.result as ArrayBuffer);
                    var len = bytes.byteLength;
                    for ( var i = 0; i < len; i++ ) {
                        content += String.fromCharCode( bytes[i] );
                    }
                    start = temp_end;
                    temp_end = start + BYTES_PER_CHUNK;
                    if (temp_end > end) {
                        temp_end = end;
                    }
                    return upload(start, end, temp_end, content, uploading_file).then((data) => resolve(data));
                }
            };
        });
    } else {
        return Promise.resolve(content);
    }
}