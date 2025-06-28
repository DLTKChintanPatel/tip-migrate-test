import { BaseDTO } from '../dto/baseDTO.model';
export interface ValidationReportDTO extends BaseDTO {
    ncNumber?: string;
    takeConfirmation?: boolean;
}