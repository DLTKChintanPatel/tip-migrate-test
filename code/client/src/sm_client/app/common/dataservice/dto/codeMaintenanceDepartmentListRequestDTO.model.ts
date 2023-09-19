export interface CodeMaintenanceDepartmentListRequestDTO {
    deptCode?: string;
    deptName?: string;
    deptNumber?: string;
    rStatus?: string;
    businessUnit?: string;
    includeChild?: boolean;
    fromDmViewer?: boolean;
}