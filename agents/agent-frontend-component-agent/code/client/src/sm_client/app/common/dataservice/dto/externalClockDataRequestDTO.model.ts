import { BaseRequestDTO } from "./baseRequestDTO.model";
import { ExternalClockData } from '../domain/externalClockData.model';

export interface ExternalClockDataRequestDTO extends BaseRequestDTO {
    externalClockInDataList?: (ExternalClockData)[];
    externalClockOutDataList?: (ExternalClockData)[];
}
