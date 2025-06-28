import {BaseRequestDTO} from "./baseRequestDTO.model";

export interface FindFormDepartmentListRequestDTO extends BaseRequestDTO{
    deptCode?: string;
    deptName?: string;
    deptNumber?: string;
}