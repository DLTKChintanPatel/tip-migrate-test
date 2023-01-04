import { BaseDTO } from "./baseDTO.model";
import { ChSource } from "../domain/chSource.model"
 


export interface SourceCodeFindFormResponseDTO extends BaseDTO {
    sourceList?: ChSource[];
}