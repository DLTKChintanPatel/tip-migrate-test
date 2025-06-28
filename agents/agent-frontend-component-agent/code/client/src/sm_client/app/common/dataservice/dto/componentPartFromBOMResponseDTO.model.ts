import { BaseDTO } from '../dto/baseDTO.model';
import { ComponentPartFromBOMDTO } from '../dto/componentPartFromBOMDTO.model';
export interface ComponentPartFromBOMResponseDTO extends BaseDTO {
    componentParts?: ComponentPartFromBOMDTO[];
}