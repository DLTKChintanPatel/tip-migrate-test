import { BaseDTO } from '../dto/baseDTO.model';
import { GDepartments } from '../domain/gDepartments.model';
export interface GDepartmentsListResponseDTO extends BaseDTO {
    gdepartmentsList?: GDepartments[];
}