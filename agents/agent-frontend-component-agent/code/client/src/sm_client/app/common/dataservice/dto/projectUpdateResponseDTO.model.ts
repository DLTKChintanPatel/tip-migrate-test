import {BaseDTO} from "./baseDTO.model";
import {GProject} from "../domain/gProject.model";

export interface ProjectUpdateResponseDTO extends BaseDTO {
    contract?: (GProject);
}