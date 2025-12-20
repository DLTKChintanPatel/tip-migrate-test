import { TipAttachmentModuleType } from "../../../components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";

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
    page?: number;
    storeFile?: string;
}