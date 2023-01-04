import {BaseDTO} from "./baseDTO.model";
import { CmChangeDisposition } from "../domain/cmChangeDisposition.model";

export interface ChangeDispositionListResponseDTO extends BaseDTO {
    changeDispositionRecordList?: CmChangeDisposition [];
}