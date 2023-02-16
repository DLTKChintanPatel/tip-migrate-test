import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { SfeWorkOrderDTO } from '../dto/sfeWorkOrderDTO.model';
export interface BatchInformationForWorkOrdersRequestDTO extends BaseRequestDTO {
    workOrders?: SfeWorkOrderDTO[];
    showGroupOp?: string;
}