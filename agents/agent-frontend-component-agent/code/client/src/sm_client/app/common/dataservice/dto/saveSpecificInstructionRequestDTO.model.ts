import { SnSpecInstructions } from '../domain/snSpecInstructions.model';
export interface SaveSpecificInstructionRequestDTO {
    isSpecificInstructionDetailUpdated?: boolean;
    isFromManufacturingPlan?: boolean;
    isSpecificInstructionCommentUpdated?: boolean;
    specificInstructionCommentText?: string;
    snSpecificInstruction?: SnSpecInstructions;
    attachmentGrpList?: number[];
    visibleAttachmentGrpList?: number[];
    mfgPlanBusinessUnit?: string;
}