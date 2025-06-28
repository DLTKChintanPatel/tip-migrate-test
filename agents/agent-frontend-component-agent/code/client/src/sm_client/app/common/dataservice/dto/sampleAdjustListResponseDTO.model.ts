import { BaseDTO } from "./baseDTO.model";
import {GAutoLevelDTO} from "./gAutoLevelDTO.model";


export interface SampleAdjustListResponseDTO extends BaseDTO {
    autoLevelList?: GAutoLevelDTO[];
}
