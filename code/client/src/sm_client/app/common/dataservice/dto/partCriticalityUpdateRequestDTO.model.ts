import {GPartCriticality} from '../domain/gPartCriticality.model';

export interface PartCriticalityUpdateRequestDTO {
    partCriticality?: GPartCriticality;
    businessUnit?: string;
    isNew?: boolean;
    isReactivating?: boolean;
}