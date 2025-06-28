import { BaseDTO } from '../dto/baseDTO.model';
export interface CpwwsgenericmoduleServiceClientBaseResponseDTO extends BaseDTO {
    severity?: any;
    success?: boolean;
    soapMethodRequest?: string;
    soapMethodResponse?: string;
}