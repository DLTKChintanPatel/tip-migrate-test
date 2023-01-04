import { GPlanApprTypeApprGrp } from "../domain/gPlanApprTypeApprGrp.model";
import { BaseRequestDTO } from "./baseRequestDTO.model";

export interface SaveUpdateGPlanApprTypeApprGrpRequestDTO extends BaseRequestDTO {
    planApprTypeApprGrpList?: GPlanApprTypeApprGrp[]
}