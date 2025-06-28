
export interface CaLetterDTO {
    caLetterPk?: number;
    configName?: string;
    addressLine1?: string;
    addressLine2?: string;
    addressLine3?: string;
    attention?: string;
    salutation?: string;
    subjectLine?: string;
    compClose?: string;
    allowSign?: string;
    author?: string;
    authTitle?: string;
    introMtsn?: number;
    closeMtsn?: number;
    revisedBy?: string;
    revisionDate?: string;
    actionOrResponse?: string;
    businessUnit?: string;
    introText?: string;
    introTextUpdated?: boolean;
    closeText?: string;
    closeTextUpdated?: boolean;
}