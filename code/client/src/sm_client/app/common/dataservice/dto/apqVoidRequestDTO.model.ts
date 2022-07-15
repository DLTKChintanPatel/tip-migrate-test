import { ApqVoidDTO } from "./apqVoidDTO.model";


export interface ApqVoidRequestDTO extends ApqVoidDTO {
    voidComment?: string;
    voidAttachmentGrp?: number;
}