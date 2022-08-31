import { BaseDTO } from '../dto/baseDTO.model';
import { StandardDispDTO } from '../dto/standardDispDTO.model';
export interface StandardDispResponseDTO extends BaseDTO {
    standardDisp?: StandardDispDTO[];
}