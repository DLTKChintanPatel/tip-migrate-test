import { DmDocument } from "../domain/dmDocument.model";
import { BaseDTO } from "./baseDTO.model";


export interface UpdateDmEscalationResponseDTO  extends BaseDTO {
    dmDocument?: DmDocument;
}