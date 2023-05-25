import { BaseDTO } from './baseDTO.model';
import { LoggedInUsersList } from '../domain/loggedInUsersList.model';
import { LoggedInUsersCountDTO } from './loggedInUsersCountDTO.model';
export interface LoggedInUsersResponseDTO extends BaseDTO {
    loggedInUsersList?: LoggedInUsersList[];
    tipQaCnt?: LoggedInUsersCountDTO;
    tipSfeCnt?: LoggedInUsersCountDTO;
    readOnlyCnt?: LoggedInUsersCountDTO;
}