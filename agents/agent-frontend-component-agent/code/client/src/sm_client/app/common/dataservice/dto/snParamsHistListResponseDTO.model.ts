import { BaseDTO } from '../dto/baseDTO.model';
import { SnSetupDTO } from '../dto/snSetupDTO.model';
export interface SnParamsHistListResponseDTO extends BaseDTO {
    snSetupList?: SnSetupDTO[];
}