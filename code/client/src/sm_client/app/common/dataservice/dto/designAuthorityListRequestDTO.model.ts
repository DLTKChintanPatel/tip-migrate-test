import { BaseRequestDTO } from './baseRequestDTO.model';

export interface DesignAuthorityListRequestDTO extends BaseRequestDTO{
    designAuthority?: string;
    description?: string;
}