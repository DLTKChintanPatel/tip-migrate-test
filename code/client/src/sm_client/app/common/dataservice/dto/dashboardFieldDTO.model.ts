import { BaseDTO } from '../dto/baseDTO.model';
export interface DashboardFieldDTO extends BaseDTO {
    id?: number;
    displayName?: string;
    dbField?: string;
    opType?: string;
}