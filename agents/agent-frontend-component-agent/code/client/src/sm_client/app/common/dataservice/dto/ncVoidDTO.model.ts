import { BaseInterface } from "../domain/baseInterface.model";
import { CustomDataDTO } from "./customDataDTO.model";

export interface NcVoidDTO extends BaseInterface {
    ncsn?: number;
    businessUnit?: string;
    ncnumber?: string;
    ncRev?: string;
    ncStatus?: string;
    ncQtyNc?: number;
    ncWhoResp?: string;
    workOrder?: string;
    ncRecNum?: string;
    ncPo?: string;
    ncLn?: number;
    ncSupplier?: string;
    ncSupPn?: string;
    ncPn?: string;
    ncInspector?: string;
    ncDateCreat?: string;
    ncLocation?: string;
    ncFailChain?: string;
    ncReferenceDoc?: string;
    cntLine?: number;
    cntCause?: number;
    cntDisp?: number;
    cntAppr?: number;
    cntClose?: number;
    voidComment?: string;
    additionalFields?: (CustomDataDTO)[];
    attachmentGrp?: number;
    ncType?: string;
    ncTypeRev?: number;
}