import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface CmDeleteRequestDTO extends BaseRequestDTO {
    cmsn?: number;
}