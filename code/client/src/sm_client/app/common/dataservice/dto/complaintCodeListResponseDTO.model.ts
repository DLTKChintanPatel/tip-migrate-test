import {BaseDTO} from './baseDTO.model';
import {GComplaintCode} from "../domain/gComplaintCode.model";

export interface ComplaintCodeListResponseDTO extends BaseDTO {
    complaintRecordList?: (GComplaintCode) [];
}