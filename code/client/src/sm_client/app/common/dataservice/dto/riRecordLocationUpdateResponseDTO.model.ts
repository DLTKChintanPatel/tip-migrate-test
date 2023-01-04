import {BaseRequestDTO} from "./baseRequestDTO.model";
import { RiMaintainLocByInspDTO } from "./riMaintainLocByInspDTO.model";

export interface RiRecordLocationUpdateResponseDTO extends BaseRequestDTO {
    riMaintainLocByInsp?: RiMaintainLocByInspDTO
}