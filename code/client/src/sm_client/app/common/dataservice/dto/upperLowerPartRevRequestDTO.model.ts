import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface UpperLowerPartRevRequestDTO extends BaseRequestDTO {
    workOrder?: string;
    partNumber?: string;
    partRevision?: string;
    itemType?: string;
    businessUnit?: string;
    loginId?: string;
}