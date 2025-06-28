import { BaseDTO } from "./baseDTO.model";
import { GFindingCodes } from "../domain/gFindingCodes.model";

export interface FindingCodeUpdateResponseDTO extends BaseDTO {
    findingCode?: GFindingCodes;
}