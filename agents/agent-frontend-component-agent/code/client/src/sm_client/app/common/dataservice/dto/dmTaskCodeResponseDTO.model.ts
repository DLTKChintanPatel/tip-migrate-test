import { BaseDTO } from './baseDTO.model';
import { GTaskCode } from '../domain/gTaskCode.model';

export interface DmTaskCodeResponseDTO extends BaseDTO {
    dmTaskCodeList?: GTaskCode[],
}