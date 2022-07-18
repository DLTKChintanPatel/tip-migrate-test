import { DmDocument } from "../domain/dmDocument.model";
import { BaseRequestDTO } from "./baseRequestDTO.model";


export interface UpdateDmEscalationRequestDTO extends BaseRequestDTO {
    dmDocument?: DmDocument;
}