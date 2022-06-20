import {BaseDTO} from "./baseDTO.model";
import {GDepartments} from "../domain/gDepartments.model";

export interface FindFormDepartmentListResponseDTO extends BaseDTO{
    departmentList?: GDepartments [];
}