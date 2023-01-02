import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface GetUpperLevelForUpdateFromNcRequestDTO extends BaseRequestDTO {
    serialNumberList?: string[];
    partNumber?: string;
    subAssyPartNumber?: string;
    subAssySerialNumber?: string;
}