import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface TipPopupRequestDTO extends BaseRequestDTO {
    popupId?: number;
    letter?: string;
    moduleSn?: number;
    moduleName?: string;
    fromAuditTrail?: boolean;
    lineNumber?: number;
    tabName?: string;
}