import { isNullOrEmptyString, isNullOrUndefined } from "./objectUtils";

export function stripTagsAndWhitespaceFromHTML(memoText: string): string {
    if (memoText) {
        return memoText.replace(/<\/?[^>]+(>|$)/g, "").trim();
    } else {
        return memoText;
    }
}

/** Convert C300000454 into 454 */
export function getSnFromNumber(documentNumber: string): number {
    if (documentNumber) {
        //Remove the type
        var snWithoutType = documentNumber.substring(2);
        //Remove the zeros
        let documentSn = parseInt(snWithoutType);
        return documentSn;
    } else {
        return null;
    }
}

export function removeHeadAndBodyTagsFromHTML(memoText: string): string {
    if (memoText) {
        let htmlText = memoText;
        let wrapped = $("<div>" + htmlText + "</div>");
        wrapped.find("meta").remove();
        wrapped.find("title").remove();
        memoText = wrapped.html();
        return memoText;
    } else {
        return memoText;
    }
}

export function isNumericString(str): boolean {
    if (typeof str != "string") return false // we only process strings!  
    return !isNaN(+str) && // use type coercion to parse the _entirety_ of the string (`parseFloat` alone does not do this)...
           !isNaN(parseFloat(str)) // ...and ensure strings of whitespace fail
}

// Will return JSON.stringify of object with circular reference.
export function stringifyWithCircularReference(obj): string {
    let cache = [];
        let str = JSON.stringify(obj, function(key, value){
            if(typeof value === "object" && value !== null) {
                if(cache.indexOf(value) !== -1) {
                    // Circular Reference Found
                    return;
                }
                cache.push(value);
            }
            return value;
        });
        cache = null;
        return str;
}

export function areNonEmptyEqualStrings(a: string, b:string): boolean {
    return !isNullOrEmptyString(a) && !isNullOrEmptyString(b) && a === b;
}

export function denullString(s: string): string {
    return isNullOrUndefined(s) ? "" : s;
}
