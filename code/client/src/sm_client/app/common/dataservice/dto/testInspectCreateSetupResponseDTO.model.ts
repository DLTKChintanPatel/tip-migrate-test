import { BaseDTO } from '../dto/baseDTO.model';
import { SnSetupDTO } from '../dto/snSetupDTO.model';
import { GOperation } from '../domain/gOperation.model';
import { OperationCustomPopup } from '../dto/operationCustomPopup.model';
import { GWorkOrders } from '../domain/gWorkOrders.model';
import { GDefectCodes } from '../domain/gDefectCodes.model';
import { StandardRemarkDTO } from '../dto/standardRemarkDTO.model';
import { SpecInstructionsDTO } from '../dto/specInstructionsDTO.model';
import { GSkillsToEmp } from '../domain/gSkillsToEmp.model';
export interface TestInspectCreateSetupResponseDTO extends BaseDTO {
    snSetup?: SnSetupDTO;
    operation?: GOperation;
    operationCustomPopup?: OperationCustomPopup;
    gWorkOrders?: GWorkOrders;
    itemMasterPartRev?: string;
    traceBySerialNumber?: string;
    defectCodeList?: GDefectCodes[];
    standardRemarksList?: StandardRemarkDTO[];
    specialInstructions?: SpecInstructionsDTO[];
    specialInstructionText?: string;
    attachmentGrp?: number;
    attachmentGrpViewable?: number;
    attachment?: any[];
    snSpecialInstructionText?: string;
    snSpecialInstructionHtmlText?: string;
    skillsToEmpList?: GSkillsToEmp[];
    resultAttachmentGrp?: number;
}