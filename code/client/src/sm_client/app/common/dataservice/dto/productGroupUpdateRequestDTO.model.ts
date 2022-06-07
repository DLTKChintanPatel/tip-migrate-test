import { BaseRequestDTO } from './baseRequestDTO.model';
import { ChProductGroup } from '../domain/chProductGroup';

export interface ProductGroupUpdateRequestDTO extends BaseRequestDTO {
    productGroupRecord?: ChProductGroup;
    isNew?: boolean;
    isReactivating?: boolean;
}