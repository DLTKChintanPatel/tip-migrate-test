import {BaseDTO} from "./baseDTO.model";
import {IpCommCrit} from "../domain/ipCommCrit.model";

export interface FindFormIpCommonCriteriaResponseDTO extends BaseDTO {
    commonCriteriaList?: IpCommCrit [];
}