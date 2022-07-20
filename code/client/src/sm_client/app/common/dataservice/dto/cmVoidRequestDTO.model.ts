import { CmVoidDTO } from '../dto/cmVoidDTO.model';
export interface CmVoidRequestDTO extends CmVoidDTO {
    voidComment?: string;
    voidAttachmentGrp?: number;
}