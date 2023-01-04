import { BaseInterface } from "../domain/baseInterface.model";

export interface ChComplaintFindFormDTO extends BaseInterface {
    chnumber?: string;
    chSummary?: string;
    customerNumber?: string;
    chType?: string;
    partNumber?: string;
    businessUnit?: string;
    chDateCreat?: string;
    dateModified?: string;
    chStatus?: string;
}