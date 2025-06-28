import {BaseDTO} from "./baseDTO.model";
import {ChSource} from "../domain/chSource.model";

export interface SourceCodeListResponseDTO extends BaseDTO {
    sourceList?: ChSource[];
}