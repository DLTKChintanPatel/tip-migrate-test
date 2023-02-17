import { BaseDTO } from '../dto/baseDTO.model';
import { TimeZoneInfo } from '../dto/timeZoneInfo.model';
export interface TimeZoneListDTO extends BaseDTO {
    timeZoneList?: TimeZoneInfo[];
    currentServerTimeZone?: string;
}