import {BaseDTO} from "./baseDTO.model";
import {ChSource} from "../domain/chSource.model";

export interface SourceCodeUpdateResponseDTO extends BaseDTO {
    source?: ChSource;
}