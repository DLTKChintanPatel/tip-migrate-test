import { RequestDTO } from '../dto/requestDTO.model';
export interface RIBlankCritModRequestDTO extends RequestDTO {
    businessUnit?: string;
    riResultPk?: number;
    blankCritDesc?: string;
    blankInstText?: string;
    blankInstChanged?: boolean;
    instAttachmentGrp?: number;
}