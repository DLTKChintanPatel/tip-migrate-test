import { BaseDTO } from '../dto/baseDTO.model';
import { AvailableMaterialRecordDTO } from './availableMaterialRecordDTO.model';
export interface AvailableMaterialResponseDTO extends BaseDTO {
    availableMaterialList?: AvailableMaterialRecordDTO[];
}