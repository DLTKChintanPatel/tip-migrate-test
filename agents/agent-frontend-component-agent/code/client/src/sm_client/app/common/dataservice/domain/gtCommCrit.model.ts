import { DomainBase } from '../domain/domainBase.model';
export interface GtCommCrit extends DomainBase {
    gtCommCritPk?: number;
    critSn?: number;
    critCode?: string;
    critRev?: number;
    critDesc?: string;
    measurementReq?: string;
    alwNumValues?: string;
    critDate?: string;
    whoModified?: string;
    specMin?: number;
    specMax?: number;
    target?: number;
    newArticle?: string;
    calArticle?: string;
    instMtsn?: number;
    skillLevel?: string;
    classification?: string;
    attachmentGrp?: number;
    businessUnit?: string;
    passFailRequired?: string;
    units2?: string;
    appliesToPmNewArticle?: string;
    appliesToPmMonthly?: string;
    appliesToPmQuarterly?: string;
    appliesToPmSemiAnnual?: string;
    appliesToPmAnnual?: string;
    attachmentGrpTemplate?: number;
    appliesToPmWeekly?: string;
    negativeTolerance?: number;
    bilateralTolerance?: number;
    positiveTolerance?: number;
    measurementType?: string;
    toleranceType?: string;
    preloadQtyType?: string;
    numberRowsPerPiece?: number;
    attachmentGrpViewable?: number;
    gdtPrimary?: string;
    gdtDescription?: string;
    toolNumbersRequired?: string;
    minimumNumberToolsRequired?: number;
    allowAttributeSpecs?: string;
    appliesToPmUses?: string;
    appliesToPmIntervals?: string;
    minimumDecimalPrecision?: number;
    appliesToPmDays?: string;
}

export interface ExtendedGtCommCrit extends GtCommCrit {
    instText?: string;
    isInstTextRevised?: string;
    isRecordActive?: boolean;
}