import {BaseDTO} from "./baseDTO.model";
import {GFracasIdentifier} from "../domain/gFracasIdentifier.model";

export interface FracasIdentifierResponseDTO extends BaseDTO {
    gFracasIdentier?: (GFracasIdentifier);
}