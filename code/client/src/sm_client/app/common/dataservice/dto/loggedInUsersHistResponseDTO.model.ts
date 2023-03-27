import { BaseDTO } from '../dto/baseDTO.model';
import { LoggedInUserHistObjDTO } from '../dto/loggedInUserHistObjDTO.model';
export interface LoggedInUsersHistResponseDTO extends BaseDTO {
    loginHistData?: LoggedInUserHistObjDTO[];
}