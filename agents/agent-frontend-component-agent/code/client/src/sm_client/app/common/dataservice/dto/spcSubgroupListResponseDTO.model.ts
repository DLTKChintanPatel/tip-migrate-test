import { BaseDTO } from '../dto/baseDTO.model';
import { SpcSubgroupDTO } from '../dto/spcSubgroupDTO.model';
export interface SpcSubgroupListResponseDTO extends BaseDTO {
    spcSubgroupList?: SpcSubgroupDTO[];
}