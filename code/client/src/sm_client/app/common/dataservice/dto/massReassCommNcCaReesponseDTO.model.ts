import { BaseDTO } from '../dto/baseDTO.model';
import { ValidationReportDTO } from '../dto/validationReportDTO.model';
import { NonconformanceDTO } from './nonconformanceDTO.model';
export interface MassReassCommNcCaReesponseDTO extends BaseDTO {
    isSuccessful?: boolean;
    validationReportList?: ValidationReportDTO[];
    updatedNcList?: NonconformanceDTO[];
}