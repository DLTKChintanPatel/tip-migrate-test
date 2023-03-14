import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { CaAging } from '../domain/caAging.model';
export interface CaActionHistoryRequestDTO extends BaseRequestDTO {
    caAging?: CaAging;
    actionHistoryComments?: string;
}