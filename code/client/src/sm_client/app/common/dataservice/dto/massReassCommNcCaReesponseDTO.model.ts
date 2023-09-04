import { BaseDTO } from '../dto/baseDTO.model';
import { ValidationReportDTO } from '../dto/validationReportDTO.model';
export interface MassReassCommNcCaReesponseDTO extends BaseDTO {
    isSuccessful?: boolean;
    validationReportList?: ValidationReportDTO[];
}