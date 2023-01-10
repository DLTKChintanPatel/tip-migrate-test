import { BaseDTO } from '../dto/baseDTO.model';
import { TcmFilteredWorkOrderBomDTO } from './tcmFilteredWorkOrderBomDTO.model';
export interface TcmFilteredWorkOrderBomResponseDTO extends BaseDTO {
    tcmFilteredWorkOrderBomList?: TcmFilteredWorkOrderBomDTO[];
}