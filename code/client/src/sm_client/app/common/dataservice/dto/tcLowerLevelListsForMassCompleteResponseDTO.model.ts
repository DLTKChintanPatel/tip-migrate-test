import { BaseDTO } from '../dto/baseDTO.model';
import { TcGetResponseDTO } from '../dto/tcGetResponseDTO.model';
export interface TcLowerLevelListsForMassCompleteResponseDTO extends BaseDTO {
    tcDetailListForUpperLevel?: TcGetResponseDTO[];
}