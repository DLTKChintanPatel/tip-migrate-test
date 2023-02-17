import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface AgentsAdministrationRequestDTO extends BaseRequestDTO {
    serviceType?: string;
}