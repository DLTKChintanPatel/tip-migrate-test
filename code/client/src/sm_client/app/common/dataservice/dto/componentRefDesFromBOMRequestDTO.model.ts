import { BaseDTO } from '../dto/baseDTO.model';
export interface ComponentRefDesFromBOMRequestDTO extends BaseDTO {
    partNumber?: string;
    component?: string;
    businessUnit?: string;
}