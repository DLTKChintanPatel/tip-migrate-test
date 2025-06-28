import { RequestDTO } from '../dto/requestDTO.model';
import { GDepartmentToAprovals } from '../domain/gDepartmentToAprovals.model';
export interface GDepartmentsRequestDTO extends RequestDTO {
    gdepartmentsPk?: number;
    deptCode?: string;
    deptNumber?: string;
    deptName?: string;
    businessUnit?: string;
    appliesToDmViewer?: string;
    rstatus?: string;
    isDeleted?: boolean;
    gDepartmentToAprovalsList?: GDepartmentToAprovals[];
    false?: boolean;
    queryLbu?: boolean
}