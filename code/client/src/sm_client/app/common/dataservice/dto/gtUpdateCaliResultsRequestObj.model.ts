
export interface GtUpdateCaliResultsRequestObj {
    gtsn?: number;
    startDate?: string;
    completeDate?: string;
    calDueDate?: string;
    nextCalDate?: string;
    endLogin?: string;
    supplier?: string;
    siteCode?: string;
    calComplete?: string;
    pmComplete?: string;
    cirtificateNumber?: string;
    calibrationCost?: number;
    calibWithAdj?: string;
    passOrFail?: string;
    calRecMtsn?: number;
    remarkText?: string;
    isRemarkRevised?: string;
    attachmentGrp?: number;
    startedBy?: string;
    whoModified?: string;
    dateModified?: string;
    calStatus?: string;
    ncsn?: number;
    toolNum?: string;
    inspStatus?: string;
    frequency?: number;
    frequencyType?: string;
    toolStatus?: string;
    locationCode?: string;
}