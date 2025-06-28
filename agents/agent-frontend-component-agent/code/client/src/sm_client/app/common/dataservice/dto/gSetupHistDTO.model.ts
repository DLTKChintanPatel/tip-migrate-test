import { BaseDTO } from '../dto/baseDTO.model';
import { GSetupDTO } from '../dto/gSetupDTO.model';
export interface GSetupHistDTO extends BaseDTO {
    gSetupHist?: GSetupDTO[];
}