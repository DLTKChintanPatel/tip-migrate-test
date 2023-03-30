import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { PoClauseDetailDTO } from '../dto/poClauseDetailDTO.model';
export interface PoClauseDetailResponseDTO extends BaseRequestDTO {
    poLineMtsn?: number;
    poLineMemoText?: string;
    poLineAttachGrp?: number;
    poHeaderMtsn?: number;
    poHeaderMemoText?: string;
    poClauseDetailList?: PoClauseDetailDTO[];
}