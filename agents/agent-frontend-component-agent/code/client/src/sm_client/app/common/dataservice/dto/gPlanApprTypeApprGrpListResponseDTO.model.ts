import { GPlanApprTypeApprGrp } from "../domain/gPlanApprTypeApprGrp.model";
import { BaseDTO } from "./baseDTO.model";

export interface GPlanApprTypeApprGrpListResponseDTO extends BaseDTO {
    gplanApprTypeApprGrpList?: GPlanApprTypeApprGrp[]
}