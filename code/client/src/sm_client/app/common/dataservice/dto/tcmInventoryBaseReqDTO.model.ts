import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface TcmInventoryBaseReqDTO extends BaseRequestDTO {
    inventory?: string;
}