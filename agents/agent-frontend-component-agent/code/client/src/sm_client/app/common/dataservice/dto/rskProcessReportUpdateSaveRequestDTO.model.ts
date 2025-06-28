import {BaseRequestDTO} from "./baseRequestDTO.model";
import {RskProcessReportFullDTO} from "./rskProcessReportFullDTO.model";

export interface RskProcessReportUpdateSaveRequestDTO extends BaseRequestDTO{
    rskProcessReportRecord?: RskProcessReportFullDTO;
    isNew?: boolean;
}