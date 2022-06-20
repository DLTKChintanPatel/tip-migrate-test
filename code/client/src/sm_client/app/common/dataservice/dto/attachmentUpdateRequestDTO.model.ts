import { UpdateKind } from "src/sm_client/app/types/tipBasicTypes";
import { AttachmentRequestDTO } from "./attachmentRequestDTO.model";

export interface AttachmentUpdateRequestDTO extends AttachmentRequestDTO{
    updateKind?: UpdateKind;
    critAttachPk?: number;
    filename?: string;
    storeFile?: string;
    attachment?: any; // byte[], file stream
    storeDoc?: string;
    proprietary?: string;
    docViewed?: string;
    reuseAttachGrp?: boolean;
    loginId?: string;
    page?: number;
}