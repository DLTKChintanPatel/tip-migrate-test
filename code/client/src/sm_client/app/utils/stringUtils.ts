
export function stripTagsAndWhitespaceFromHTML(memoText: string): string {
    if (memoText) {
        return memoText.replace(/<\/?[^>]+(>|$)/g, "").trim();
    } else {
        return memoText;
    }
}