import { BaseRequestDTO } from "./baseRequestDTO.model";

export interface VoidChIdentificationStatusRequestDTO extends BaseRequestDTO {
    chsn?: number;
    commentText?: string;
    attachmentGrp?: number;
}