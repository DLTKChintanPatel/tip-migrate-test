import { DmDocument } from "../domain/dmDocument.model";
import { BaseDTO } from "./baseDTO.model";







export interface GetDmEscalationListResponseDTO extends BaseDTO {
    dmDocumentList?: DmDocument[];
}