import { BaseDTO } from '../dto/baseDTO.model';
export interface LoggedInUsersCountDTO extends BaseDTO {
    currentAvg?: number;
    currentPeak?: number;
    weekAvg?: number;
    weekPeak?: number;
    monthAvg?: number;
    monthPeak?: number;
}