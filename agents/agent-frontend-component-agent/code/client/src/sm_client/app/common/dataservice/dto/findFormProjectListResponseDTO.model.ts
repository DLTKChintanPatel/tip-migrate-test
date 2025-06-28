import {GProject} from "../domain/gProject.model";
import {BaseDTO} from "./baseDTO.model";

export interface FindFormProjectListResponseDTO extends BaseDTO{
    [x: string]: any;
    projectList?: GProject [];
    totalCount: number;
}
