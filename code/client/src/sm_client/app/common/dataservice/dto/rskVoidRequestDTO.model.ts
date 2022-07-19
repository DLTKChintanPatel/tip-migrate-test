import { RskVoidDTO } from '../dto/rskVoidDTO.model';
export interface RskVoidRequestDTO extends RskVoidDTO {
    voidComment?: string;
    voidAttachmentGrp?: number;
}