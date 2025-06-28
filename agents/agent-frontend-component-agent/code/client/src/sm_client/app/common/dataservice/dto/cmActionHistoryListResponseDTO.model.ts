import { BaseDTO } from '../dto/baseDTO.model';
import { CmAging } from '../domain/cmAging.model';
export interface CmActionHistoryListResponseDTO extends BaseDTO {
    cmAgingList?: CmAging[];
}