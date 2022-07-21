import { BaseRequestDTO } from "./baseRequestDTO.model";

export interface CaVoidDataRequestDTO extends BaseRequestDTO {
    canumber?: number;
    caPn?: number;
    caStatus?: string[];
    caCommodity?: string;
    caWhoResp?: string;
    caRecNum?: string;
    caPo?: string;
    caLn?: string;
    caSupplier?: string;
    caSupPn?: string;
    workOrder?: string;
    modLinkFrom?: string;
    modLinkSn?: number
}