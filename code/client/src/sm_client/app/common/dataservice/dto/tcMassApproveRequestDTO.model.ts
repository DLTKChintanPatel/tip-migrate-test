import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { DeviceApprovalRequestDTO } from '../dto/deviceApprovalRequestDTO.model';
export interface TcMassApproveRequestDTO extends BaseRequestDTO {
    deviceApprovalListToApprove?: DeviceApprovalRequestDTO[];
}