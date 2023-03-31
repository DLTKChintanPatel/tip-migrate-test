import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface PoClauseDetailDTO extends BaseRequestDTO {
    clauseCode?: string;
    clauseDesc?: string;
    clauseMtsn?: number;
    clauseMemoText?: string;
    clauseAttachGrp?: number;
}