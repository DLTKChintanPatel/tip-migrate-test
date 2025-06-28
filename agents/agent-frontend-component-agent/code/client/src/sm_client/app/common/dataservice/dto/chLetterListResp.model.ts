import { BaseDTO } from '../dto/baseDTO.model';
import { ChLetterListResponseDTO } from '../dto/chLetterListResponseDTO.model';
export interface ChLetterListResp extends BaseDTO {
    chLetterList?: ChLetterListResponseDTO[];
}