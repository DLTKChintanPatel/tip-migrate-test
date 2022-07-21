import { BaseDTO } from "./baseDTO.model";
import { ChVoidComplaintResponseDTO } from "./chVoidComplaintResponseDTO.model";

export interface GetChVoidComplaintResponsetDTO extends BaseDTO {
    complaintList?: (ChVoidComplaintResponseDTO)[];
}