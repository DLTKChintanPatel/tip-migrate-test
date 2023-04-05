import { BaseDTO } from '../dto/baseDTO.model';
export interface WorkOrderSerialsAndStatusResponseDTO extends BaseDTO {
    serialnum?: string[];
    traceBySerialStatus?: string;
}