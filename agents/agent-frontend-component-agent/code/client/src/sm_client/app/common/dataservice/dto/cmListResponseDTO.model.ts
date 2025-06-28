import { BaseDTO } from '../dto/baseDTO.model';
import { CmListResultDTO } from '../dto/cmListResultDTO.model';
export interface CmListResponseDTO extends BaseDTO {
    cmResultDTOList?: CmListResultDTO[];
}