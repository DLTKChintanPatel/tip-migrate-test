import { BaseDTO } from '../dto/baseDTO.model';
import { ChTypeToCauseDTO } from '../dto/chTypeToCauseDTO.model';
export interface ChTypeToCauseCodeListResponseDTO extends BaseDTO {
    chTypeToCauseList?: ChTypeToCauseDTO[];
}