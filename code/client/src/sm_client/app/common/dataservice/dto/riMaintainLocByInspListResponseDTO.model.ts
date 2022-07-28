import {BaseDTO} from "./baseDTO.model";
import {RiMaintainLocByInspDTO} from "./riMaintainLocByInspDTO.model";

export interface RiMaintainLocByInspListResponseDTO extends BaseDTO {
    riMaintainLocByInspList?: RiMaintainLocByInspDTO[];
}