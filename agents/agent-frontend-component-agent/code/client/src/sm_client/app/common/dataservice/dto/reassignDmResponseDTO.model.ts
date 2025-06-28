import { BaseDTO } from '../dto/baseDTO.model';
import { DmDocument } from '../domain/dmDocument.model';
export interface ReassignDmResponseDTO extends BaseDTO {
    dmDocument?: DmDocument;
}