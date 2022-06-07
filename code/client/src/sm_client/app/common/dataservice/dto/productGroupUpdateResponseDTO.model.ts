import { BaseDTO } from './baseDTO.model';
import { ChProductGroup } from '../domain/chProductGroup';

export interface ProductGroupUpdateResponseDTO extends BaseDTO {
    productGroupRecord?: ChProductGroup;
}