import { BaseDTO } from '../dto/baseDTO.model';
import { DmDocumentHist } from '../domain/dmDocumentHist.model';
import { DmAging } from '../domain/dmAging.model';
export interface DmDocumentHistoryResponseDTO extends BaseDTO {
    dmDocumentHist?: DmDocumentHist[];
    dmDocumentActionList?: DmAging[];
}