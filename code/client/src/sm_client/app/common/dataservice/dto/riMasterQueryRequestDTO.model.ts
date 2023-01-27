
export interface RiMasterQueryRequestDTO {
    partNumber?: string;
    partRev?: string;
    supplier?: string;
    siteCode?: string;
    manufacturer?: string;
    defectLocation?: string;
    partFamily?: string;
    dateOfFirstReceipt?: string;
    partCriticalityCode?: string;
    recordUsedInFirstRcptChk?: string;
    lotsSkipped?: number;
    qualificationLots?: number;
    skipLots?: number;
    qualifyingLotsReq?: number;
    overrideNumberOfDays?: number;
    reasonChangedSkipLot?: string;
    dateLastInspected?: string;
    dateLastSkipped?: string;
    recordUsedInSkipLotChk?: string;
    currentLevel?: string;
    previousLevel?: string;
    changeDirection?: string;
    revisedBy?: string;
    changeSource?: string;
    reasonChangedSampling?: string;
    currentLevelRevision?: number;
    dateRevised?: string;
    disContSampl?: string;
    recordUsedInSampling?: string;
    businessUnit?: string;
    rStatus?: string;
}