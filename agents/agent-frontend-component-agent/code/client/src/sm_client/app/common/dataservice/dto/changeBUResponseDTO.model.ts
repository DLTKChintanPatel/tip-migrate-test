import { BaseDTO } from '../dto/baseDTO.model';
import { MasterBUDTO } from '../dto/masterBUDTO.model';
export interface ChangeBUResponseDTO extends BaseDTO {
    masterBUList?: MasterBUDTO[];
}