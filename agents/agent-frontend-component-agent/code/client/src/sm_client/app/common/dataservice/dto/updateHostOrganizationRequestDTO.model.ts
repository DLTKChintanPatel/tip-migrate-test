import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { HostOrganizationMappingDTO } from '../dto/hostOrganizationMappingDTO.model';
export interface UpdateHostOrganizationRequestDTO extends BaseRequestDTO {
    agentList?: HostOrganizationMappingDTO[];
    serviceType?: string;
}