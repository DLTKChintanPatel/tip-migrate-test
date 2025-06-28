import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { NcAging } from '../domain/ncAging.model';
export interface NcActionHistoryRequestDTO extends BaseRequestDTO {
    ncAging?: NcAging;
    actionHistoryComments?: string;
}