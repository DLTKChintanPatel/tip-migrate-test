import {GDepartmentToAprovals} from "./gDepartmentToAprovals.model";

export class GDepartments {
    gdepartmentsPk?: number;
    deptCode?: string;
    deptNumber?: string;
    deptName?: string;
    businessUnit?: string;
    appliesToDmViewer?: string;
    rstatus?: string;
    hostLastImportDate?: Date;
    hostMrpType?: string;
    hostOrganization?: string;
    gDepartmentToAprovalsList?: (GDepartmentToAprovals) [];
    revisedBy?: string;
    dateRevised?: Date;
}