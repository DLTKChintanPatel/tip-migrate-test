import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface GenericCustomDataGetRequestDTO extends BaseRequestDTO {
    elementIdList?: number[];
    moduleName?: string;
    moduleSn?: number;
    screenName?: string;
    fromAuditTrail?: boolean;
}