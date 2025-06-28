import {BaseRequestDTO} from "./baseRequestDTO.model";
import { FmeVoidDTO } from "./FfmeVoidDTO.model";

export interface FmeVoidRequestDTO extends FmeVoidDTO {
    voidComment?: string;
    voidAttachmentGrp?: number;
}