import { BaseDTO } from '../dto/baseDTO.model';
export interface AllowedBusinessUnitList extends BaseDTO {
    businessUnitList?: string[];
}