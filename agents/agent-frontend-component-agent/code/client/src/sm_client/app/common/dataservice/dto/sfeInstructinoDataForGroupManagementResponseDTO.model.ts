import { BaseDTO } from '../dto/baseDTO.model';
import { SFEInstructionDataResponseDTO } from '../dto/sFEInstructionDataResponseDTO.model';
import { CustomElementGetResponseDTO } from '../dto/customElementGetResponseDTO.model';
export interface SfeInstructinoDataForGroupManagementResponseDTO extends BaseDTO {
    responseDTOList?: SFEInstructionDataResponseDTO[];
    customElementsAssociatedToTheGroupOp?: CustomElementGetResponseDTO;
}