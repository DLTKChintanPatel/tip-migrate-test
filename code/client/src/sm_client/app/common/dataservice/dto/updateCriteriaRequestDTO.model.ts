
export interface UpdateCriteriaRequestDTO {
    amResultPk?: number;
    amsn?: number;
    critSn?: number;
    critCode?: string;
    passFailCode?: string;
    operationStatus?: string;
    caRequired?: string;
    businessUnit?: string;
    critType?: string;
    resultMtsn?: number;
    resultMemoText?: string;
    resultAttachmentGrp?: number;
    caNumber?: string;
    score?: number;
    blankCritDesc?: string;
    critCodeOrder?: number;
}
