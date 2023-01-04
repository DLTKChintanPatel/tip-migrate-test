import {BaseRequestDTO} from "./baseRequestDTO.model";

export interface TcmInventoryStatusByStatusTypeRequestDTO extends BaseRequestDTO {
    statusType?: string;
}