import { BaseRequestDTO } from './baseRequestDTO.model';
import { GDesignAuthority } from '../domain/gDesignAuthority.model';

export interface DesignAuthorityUpdateRequestDTO extends BaseRequestDTO{
    designRecord?: GDesignAuthority;
    isNew?: boolean;
    isReacivating?: boolean;
}