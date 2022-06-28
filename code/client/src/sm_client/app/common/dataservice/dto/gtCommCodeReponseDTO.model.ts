import { BaseDTO } from "./baseDTO.model";



export interface GtCommCodeReponseDTO extends BaseDTO {
     commRefNum?: string;
     commDesc?: string;
     appliesToCalibration?: string;
     appliesToPm?: string;
     status?: string;
     businessUnit?: string;
     revisedBy?: string;
     dateRevised?: Date;
}