import { BaseDTO } from '../dto/baseDTO.model';
export interface QueryTypeDTO extends BaseDTO {
    qType?: string;
    displayName?: string;
}