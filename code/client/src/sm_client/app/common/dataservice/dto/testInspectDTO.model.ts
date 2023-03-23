import { BaseDTO } from '../dto/baseDTO.model';
export interface TestInspectDTO extends BaseDTO {
    serialnum?: string;
    snsn?: number;
    dateCodeQuantity?: number;
    defectQty?: number;
    defectnum?: string;
    retestInsp?: boolean;
    operation?: string;
    stepOrder?: number;
    stepOrderSub?: number;
    opdatetime?: string;
    operator?: string;
}