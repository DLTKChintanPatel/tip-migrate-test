import { BaseDTO } from '../dto/baseDTO.model';
import { LoggedInUsersList } from '../domain/loggedInUsersList.model';
export interface LoggedInUsersResponseDTO extends BaseDTO {
    loggedInUsersList?: LoggedInUsersList[];
    currentAvg?: number;
    currentPeak?: number;
    weekAvg?: number;
    weekPeak?: number;
    monthAvg?: number;
    monthPeak?: number;
}