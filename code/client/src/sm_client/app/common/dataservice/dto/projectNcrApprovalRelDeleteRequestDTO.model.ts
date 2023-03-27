import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface ProjectNcrApprovalRelDeleteRequestDTO extends BaseRequestDTO {
    ncProLogPk?: number;
    ncProject?: string;
}