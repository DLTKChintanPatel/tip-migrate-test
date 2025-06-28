import { BaseDTO } from "./baseDTO.model";

export interface AttachmentResponseDTO extends BaseDTO{
    attachmentGrp?: number;
    critAttachPk?: number;
    atSn?: number;
    atRev?: number;
    filename?: string;
    storeFile?: string;
    attachment?: any; // byte[]
    businessUnit?: string;
    storeDoc?: string;
    dmsn?: number;
    proprietary?: string;
    dmsnBusinessUnit?: string;
    docRev?: string;
    docViewed?: string;
    index: number;
    page?: number;
    rStatus?: string;
}