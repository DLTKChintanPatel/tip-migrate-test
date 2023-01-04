import { BaseDTO } from "./baseDTO.model";
import { DmDocument } from "../domain/dmDocument.model";

export interface GEscalationResponseDTO extends BaseDTO {
    dmDocumentList?: (DmDocument)[];
}