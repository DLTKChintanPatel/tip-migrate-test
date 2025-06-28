import { BaseDTO } from '../dto/baseDTO.model';
import { ChTypeToProgramCodeDTO } from '../dto/chTypeToProgramCodeDTO.model';
export interface ChTypeToProgramListResponseDTO extends BaseDTO {
    chTypeToProgramList?: ChTypeToProgramCodeDTO[];
}