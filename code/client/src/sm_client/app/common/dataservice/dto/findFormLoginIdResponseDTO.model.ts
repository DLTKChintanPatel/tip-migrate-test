import { BaseDTO } from './baseDTO.model';
import { FindFormLoginIdDTO } from './findFormLoginIdDTO.model';

export interface FindFormLoginIdResponseDTO extends BaseDTO {
    loginIdList: FindFormLoginIdDTO[];
}