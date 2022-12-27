import { DomainBase } from '../domain/domainBase.model';
export interface NcCostPopup extends DomainBase {
    ncCostPopupPk?: number;
    ncsn?: number;
    ncLetter?: string;
    lineNumber?: number;
    shopTime?: number;
    engMfg?: number;
    engQe?: number;
    engDesign?: number;
    qaQcOpenRinr?: number;
    qaQcCloseRinr?: number;
    qaQcInsp?: number;
    qaQcVendorQa?: number;
    shipRecTime?: number;
    purchTime?: number;
    accountingTime?: number;
    scrapRejectUnitCost?: number;
    scrapRejectTotalUnits?: number;
    scrapRejectDisp?: string;
    scrapRejectTotalCost?: number;
    otherMaterialCost?: number;
    ncLetterOrd?: number;
    businessUnit?: string;
}