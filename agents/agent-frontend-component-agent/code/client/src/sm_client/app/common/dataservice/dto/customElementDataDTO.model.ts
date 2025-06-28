
export interface CustomElementDataDTO {
    textValue?: string;
    numberValue?: number;
    dateValue?: string;
    textMtsn?: number;
    memoText?: string;
    isMemoTextChanged?: boolean;
    attachmentGrp?: number;
    startTime?: string;
    endTime?: string;
    elapsedTime?: number;
    elementId?: number;
    guiElementsFk?: number;
    pieceSequence?: number;
    isNewPieceDataRow?: boolean;
    docRevision?: number;
}