import { BaseDTO } from '../dto/baseDTO.model';
import { GtMaster } from '../domain/gtMaster.model';
export interface GetToolsForLabelResponseDTO extends BaseDTO {
    toolList?: GtMaster[];
}