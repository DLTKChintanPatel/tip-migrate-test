import {BaseDTO} from "./baseDTO.model";
import {IpCommCrit} from "../domain/ipCommCrit.model";
import { IpCommCritHist } from "../domain/ipCommCritHist.model";

export interface FindFormIpCommonCriteriaResponseDTO extends BaseDTO {
    commonCriteriaList?: IpCommCrit [];
    commonCriteriaHistList?: IpCommCritHist [];
    isActiveList: string;
}