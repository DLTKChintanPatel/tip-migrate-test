import { BaseDTO } from './baseDTO.model';
export interface NcCaPopup1DTO extends BaseDTO {
    businessUnit?: string;
    moduleCaPopupPk?: number;
    moduleType?: string;
    letter?: string;
    modulesn?: number;
    letterOrd?: number;
    dateModified?: string;
    rstatus?: string;
    revision?: number;
    whoModified?: string;

    effectivity?: string;
    wcCode?: string;
    respDept?: string;
    respForImpl?: string;
    mfgPurch?: string;
    mfgPurchDate?: string;
    qaSupvr?: string;
    qaSupvrDate?: string;
    caReq?: string;
    caNumber?: string;
    caStatus?: string;
}