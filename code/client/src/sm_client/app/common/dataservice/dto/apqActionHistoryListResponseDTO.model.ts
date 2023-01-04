import { BaseDTO } from '../dto/baseDTO.model';
import { ApqAging } from '../domain/apqAging.model';
export interface ApqActionHistoryListResponseDTO extends BaseDTO {
    apqAgingList?: ApqAging[];
}