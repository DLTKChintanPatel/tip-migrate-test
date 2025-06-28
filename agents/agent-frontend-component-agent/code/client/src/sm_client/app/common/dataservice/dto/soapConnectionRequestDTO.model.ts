import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface SoapConnectionRequestDTO extends BaseRequestDTO {
    businessUnit?: string;
    mrpType?: string;
    agentType?: string;
    interfaceType?: string;
    systemName?: string;
    companyId?: string;
    wsTokenUserName?: string;
    wsTokenPassword?: string;
    wsTokenType?: string;
    vendorId?: string;
    soapMethodXml?: string;
}