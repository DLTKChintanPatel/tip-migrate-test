import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface WOMaterialInfoRequestDTO extends BaseRequestDTO {
    parentWorkOrder?: string;
    screenName?: string;
    parentWorkOrderList?: string[];
}