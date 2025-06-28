import { BaseRequestDTO } from './baseRequestDTO.model';

export interface ActionCodeDeleteOrReactivateRequestDTO extends BaseRequestDTO {
    actionCode?: string;
    revisedBy?: string;
    dateRevised?: string;
}