import { BaseDTO } from "./baseDTO.model";
import { ExternalClockData } from "../domain/externalClockData.model";

export interface ExternalClockDataResponseDTO extends BaseDTO {
    externalClockData?: ExternalClockData;
}
