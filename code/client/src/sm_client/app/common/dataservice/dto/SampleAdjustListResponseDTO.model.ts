import { BaseDTO } from "./baseDTO.model";
import {GAutoLevelDTO} from "../domain/GAutoLevelDTO.model";


export interface SampleAdjustListResponseDTO extends BaseDTO {
    autoLevelList?: GAutoLevelDTO[];
}
