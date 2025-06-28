import {BaseDTO} from './baseDTO.model';
import {GFracasIdentifier} from "../domain/gFracasIdentifier.model";

export interface FracasIdentifierListResponseDTO extends BaseDTO {
    gFracasIdentifierList?: (GFracasIdentifier) [];
    fracasIdentifierStringList?: string [];
}