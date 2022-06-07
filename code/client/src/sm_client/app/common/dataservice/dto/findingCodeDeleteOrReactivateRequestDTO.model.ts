import { BaseRequestDTO } from './baseRequestDTO.model';

export interface FindingCodeDeleteOrReactivateRequestDTO extends BaseRequestDTO{
     findingCode?:  string;
}