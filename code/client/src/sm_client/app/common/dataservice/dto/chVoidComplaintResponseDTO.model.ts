import { BaseInterface } from "../domain/baseInterface.model";

export interface ChVoidComplaintResponseDTO extends BaseInterface {
    chsn?: number;
    businessUnit?: string;
    chType?: string;
    chTypeRev?: number;
    chStatus?: string;
    chnumber?: string;
    chDateAware?: string;
    sourceCode?: string;
    customerNumber?: string;
    customerType?: string;
    casn?: number;
    chLetter?: string;
    partNumber?: string;
    productModelNum?: string;
    lotNumber?: string;
    serialNum?: string;
    dateOfIncident?: string;
    ncsn?: number;
}