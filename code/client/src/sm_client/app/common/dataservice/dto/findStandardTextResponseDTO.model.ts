import { BaseDTO } from "./baseDTO.model";
import { GStandardText } from "../domain/gStandardText.model";

export interface FindStandardTextResponseDTO extends BaseDTO {
    objectiveComments?: (GStandardText)[];
}