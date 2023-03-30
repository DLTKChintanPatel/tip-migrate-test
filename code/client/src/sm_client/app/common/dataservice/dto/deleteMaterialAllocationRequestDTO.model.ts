import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface DeleteMaterialAllocationRequestDTO extends BaseRequestDTO {
    workOrder?: string;
    imMaterialAllocationPk?: number;
}