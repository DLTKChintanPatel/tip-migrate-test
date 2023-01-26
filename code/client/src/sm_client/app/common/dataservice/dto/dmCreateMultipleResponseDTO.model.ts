import { BaseDTO } from '../dto/baseDTO.model';
import { DmDocument } from '../domain/dmDocument.model';
export interface DmCreateMultipleResponseDTO extends BaseDTO {
    ArrayList<>()?: DmDocument[];
}