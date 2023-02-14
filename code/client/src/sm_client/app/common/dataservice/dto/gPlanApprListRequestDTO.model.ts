import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface GPlanApprListRequestDTO extends BaseRequestDTO {
    planItem?: string;
    planNumber?: number;
    planRevision?: number;
    itemValue?: string;
    specInstSn?: number;
    authorizedOnly?: boolean;
}