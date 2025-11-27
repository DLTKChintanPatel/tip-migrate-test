import { BaseRequestDTO } from "./baseRequestDTO.model";

export interface FindFormReceiverRequestDTO extends BaseRequestDTO {
    receiverNumber?: string;
    partNumber?: string;
    poNumber?: string;
    poLineNumber?: number;
    supplier?: string;
    inspectedBy?: string;
    project?: string;
    dateDue?: string;
    dateCompleted?: string;
    inspectionRequired?: string;
    dateModified?: string;
    partGroup?: string;
    commodityCode?: string;
    programCode?: string;
    partCriticalityCode?: string;
    customer?: string;
    siteCode?: string;
    isNotTraceble?: boolean;
    isSerialized?: boolean;
    isLotControlled?: boolean;
    dateCompletedCheck?: boolean;
    exportingData?: boolean;
}