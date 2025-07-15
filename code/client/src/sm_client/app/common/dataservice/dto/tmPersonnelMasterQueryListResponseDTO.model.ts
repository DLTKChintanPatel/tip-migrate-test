import { BaseDTO } from '../dto/baseDTO.model';
import { TmPersonnelDTO } from '../dto/tmPersonnelDTO.model';
export interface TmPersonnelMasterQueryListResponseDTO extends BaseDTO {
    tmPersonnelDTO?: TmPersonnelDTO[];
    totalCount?: number;
}