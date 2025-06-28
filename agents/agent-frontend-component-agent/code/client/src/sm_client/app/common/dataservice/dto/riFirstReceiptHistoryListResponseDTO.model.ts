import { BaseDTO } from '../dto/baseDTO.model';
import { RiFirstRcptHist } from '../domain/riFirstRcptHist.model';
export interface RiFirstReceiptHistoryListResponseDTO extends BaseDTO {
    riFirstRcptHistList?: RiFirstRcptHist[];
}