import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { SFEWorkOrderDTO } from '../dto/sFEWorkOrderDTO.model';
export interface BatchInformationForWorkOrdersRequestDTO extends BaseRequestDTO {
    workOrders?: SFEWorkOrderDTO[];
    showGroupOp?: string;
}