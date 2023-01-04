import { BaseDTO } from './baseDTO.model';
import { GDesignAuthority } from '../domain/gDesignAuthority.model';

export interface DesignAuthorityListResponseDTO extends BaseDTO{
    designAuthorityList?: (GDesignAuthority) [];
}