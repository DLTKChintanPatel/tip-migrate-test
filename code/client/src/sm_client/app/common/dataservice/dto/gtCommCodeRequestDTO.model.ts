import { BaseRequestDTO } from "./baseRequestDTO.model";



export interface GtCommCodeRequestDTO extends BaseRequestDTO {
     commRefNum?: string;
     commDesc?: string;
     businessUnit?: string;
     appliesToCalibration?: string;
     appliesToPm?: string;
     status?: string;
     isNew?: boolean;
}