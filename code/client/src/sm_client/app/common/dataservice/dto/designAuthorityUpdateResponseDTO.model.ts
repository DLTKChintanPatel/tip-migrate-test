import { BaseDTO } from './baseDTO.model';
import { GDesignAuthority } from '../domain/gDesignAuthority.model';

export interface DesignAuthorityUpdateResponseDTO extends BaseDTO{
    designRecord?: GDesignAuthority;
}