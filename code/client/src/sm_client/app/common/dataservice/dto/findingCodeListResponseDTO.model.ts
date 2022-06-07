import { BaseDTO } from "./baseDTO.model";
import { GFindingCodes } from "../domain/gFindingCodes.model";

export interface FindingCodeListResponseDTO extends BaseDTO {
    findingCodeList?: (GFindingCodes)[];
}