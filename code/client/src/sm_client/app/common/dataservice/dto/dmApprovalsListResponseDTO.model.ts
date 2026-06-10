import { BaseDTO } from '../dto/baseDTO.model';
import { DmAppr } from '../domain/dmAppr.model';
import { DmDocument } from '../domain/dmDocument.model';
export interface DmApprovalsListResponseDTO extends BaseDTO {
    approvalsResponseDTO?: DmAppr[];
    dmDocument?: DmDocument;
}