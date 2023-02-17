import { BaseDTO } from '../dto/baseDTO.model';
import { GtType } from '../domain/gtType.model';
export interface getToolForBuCreateRequestDTO extends BaseDTO {
    toolType?: GtType[];
}