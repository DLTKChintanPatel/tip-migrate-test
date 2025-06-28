import { BaseDTO } from '../dto/baseDTO.model';
export interface ApproveDeviceApprovalRequestDTO extends BaseDTO {
    loginId?: string;
    businessUnit?: string;
    masterBusinessUnit?: string;
    orderNum?: string;
    partNumber?: string;
    serialNumber?: string;
    dateCode?: string;
    heatCode?: string;
    lotCode?: string;
    traceCode?: string;
    inventoryItemNumber?: string;
    approved?: boolean;
    ulsn?: number;
}