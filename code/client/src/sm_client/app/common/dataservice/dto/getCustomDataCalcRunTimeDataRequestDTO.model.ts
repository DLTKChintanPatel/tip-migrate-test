import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface GetCustomDataCalcRunTimeDataRequestDTO extends BaseRequestDTO {
    ipNumResultPk?: number;
    riNumResultPk?: number;
}