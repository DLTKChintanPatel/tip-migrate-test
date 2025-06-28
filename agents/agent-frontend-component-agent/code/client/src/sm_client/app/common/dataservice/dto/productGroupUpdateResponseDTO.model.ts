import { BaseDTO } from './baseDTO.model';
import { ChProductGroup } from '../domain/chProductGroup.model';

export interface ProductGroupUpdateResponseDTO extends BaseDTO {
    productGroupRecord?: ChProductGroup;
}