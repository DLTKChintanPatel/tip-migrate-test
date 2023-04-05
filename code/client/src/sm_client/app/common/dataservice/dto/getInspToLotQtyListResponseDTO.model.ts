import { BaseDTO } from '../dto/baseDTO.model';
import { GSampleLettersDTO } from '../dto/gSampleLettersDTO.model';
export interface GetInspToLotQtyListResponseDTO extends BaseDTO {
    sampleLetterList?: GSampleLettersDTO[];
}