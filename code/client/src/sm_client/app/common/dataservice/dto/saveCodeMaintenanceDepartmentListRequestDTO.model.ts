import {GDepartments} from "../domain/gDepartments.model";

export interface SaveCodeMaintenanceDepartmentListRequestDTO {
    departmentRecord?: GDepartments;
    isNew?: boolean;
    isReactivating?: boolean;
}