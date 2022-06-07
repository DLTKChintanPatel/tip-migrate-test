import { BaseRequestDTO } from './baseRequestDTO.model';
import { ChProductGroup } from '../domain/chProductGroup.model';

export interface ProductGroupUpdateRequestDTO extends BaseRequestDTO {
    productGroupRecord?: ChProductGroup;
    isNew?: boolean;
    isReactivating?: boolean;
}