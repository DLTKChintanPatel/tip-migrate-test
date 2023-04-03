import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface TcLowerLevelListsForMassCompleteRequestDTO extends BaseRequestDTO {
    ulsnList?: number[];
}