import { TipAttachmentModuleType } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";

export interface ApplyDMTemplateRequestDTO{
    moduleType?: TipAttachmentModuleType;
    loginId?: string;
    businessUnit?: string;
    dmsnBusinessUnit?: string;
    filename?: string;
    dmsn?: number;
    docRev?: string;
    proprietary?: string;
    attachmentGrp?: number;
    reuseAttachGrp?: boolean;
    dmTemplate?: boolean;
    page?: number;
}