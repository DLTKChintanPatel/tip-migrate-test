import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface PoClauseDetailRequestDTO extends BaseRequestDTO {
    risn?: number;
    poNumber?: string;
    poLine?: number;
    releaseNum?: number;
}