import { BaseDTO } from '../dto/baseDTO.model';
export interface DeviceApprovalRequestDTO extends BaseDTO {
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
    checkException?: boolean;
    useDeviceHistoryRecordsOnly?: boolean;
    isSerialised?: boolean;
    printPartDesc?: boolean;
    inventoryItemNumber?: string;
    ulsn?: number;
}