import {GComplaintCode} from "../domain/gComplaintCode.model";
import {BaseRequestDTO} from "./baseRequestDTO.model";

export interface ComplaintCodeUpdateRequestDTO extends BaseRequestDTO{
    complaintRecord?: GComplaintCode;
    isNew?: boolean;
    isReactivating?: boolean;
}