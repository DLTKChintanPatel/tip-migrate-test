import { BaseDTO } from "./baseDTO.model";
import { ExternalClockData } from "../domain/externalClockData.model";
import { SfeClockRetDTO } from "./sfeClockRetDTO.model";

export interface ExternalClockDataResponseDTO extends BaseDTO {
    externalClockData?: ExternalClockData;
    sfeClockData?: SfeClockRetDTO;
}
