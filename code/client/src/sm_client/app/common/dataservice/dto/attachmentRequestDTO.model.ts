import { TipAttachmentModuleType } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";

export interface AttachmentRequestDTO {
    moduleType?: TipAttachmentModuleType;
    rStatus?: string;
    businessUnit?: string;
    atSn?: number;
    atRev?: number;
    attachmentGrp?: number;
    attachmentGrpList?: number[];
    dmsn?: number;
    docRev?: string;
    dmsnBusinessUnit?: string;
    page?: number;
    definitionOnly?: boolean;
    attachmentGrpTemplate?: number;
}