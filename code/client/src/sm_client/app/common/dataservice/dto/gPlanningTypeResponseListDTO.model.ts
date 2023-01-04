import {BaseDTO} from './baseDTO.model';
import {GPlanningType} from "../domain/gPlanningType.model";

export interface GPlanningTypeResponseListDTO extends BaseDTO {
    gPlanningTypeList?: (GPlanningType) [];
}