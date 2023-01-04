import {BaseDTO} from "./baseDTO.model";
import {GDepartments} from "../domain/gDepartments.model";

export interface CodeMaintenanceDepartmentListResponseDTO extends BaseDTO {
    departmentList?: (GDepartments) [];
}