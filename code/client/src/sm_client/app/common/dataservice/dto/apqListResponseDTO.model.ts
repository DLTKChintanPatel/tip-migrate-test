import { BaseDTO } from '../dto/baseDTO.model';
import { ApqListResultDTO } from '../dto/apqListResultDTO.model';
export interface ApqListResponseDTO extends BaseDTO {
    apqResultDTOList?: ApqListResultDTO[];
}