import { BaseDTO } from './baseDTO.model';
import { LoggedInUserHistObjDTO } from './loggedInUserHistObjDTO.model';
export interface LoggedInUsersHistResponseDTO extends BaseDTO {
    tipqaLoginHistData?: LoggedInUserHistObjDTO[];
    tipSfeLoginHistData?: LoggedInUserHistObjDTO[];
    readOnlyLoginHistData?: LoggedInUserHistObjDTO[];
}