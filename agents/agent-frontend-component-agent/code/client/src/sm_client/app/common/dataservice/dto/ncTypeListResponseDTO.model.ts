import {BaseDTO} from './baseDTO.model';
import { NcTypeExtDTO } from './ncTypeExtDTO.model';

export interface NcTypeListResponseDTO extends BaseDTO {
    ncTypeList?: (NcTypeExtDTO) [];
}