import {BaseDTO} from "./baseDTO.model";
import {GDepartments} from "../domain/gDepartments.model";

export interface SaveCodeMaintenanceDepartmentListResponseDTO extends BaseDTO {
    departmentRecord?: GDepartments;
}