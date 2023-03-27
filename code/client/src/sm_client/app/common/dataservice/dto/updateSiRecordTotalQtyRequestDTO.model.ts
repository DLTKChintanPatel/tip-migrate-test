import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface UpdateSiRecordTotalQtyRequestDTO extends BaseRequestDTO {
    risn?: number;
    totalQtyChange?: number;
}