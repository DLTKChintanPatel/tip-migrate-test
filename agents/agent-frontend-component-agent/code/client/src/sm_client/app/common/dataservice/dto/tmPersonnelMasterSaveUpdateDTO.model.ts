import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { TmPersonnelDTO } from '../dto/tmPersonnelDTO.model';
export interface TmPersonnelMasterSaveUpdateDTO extends BaseRequestDTO {
    tmPersonnelDTO?: TmPersonnelDTO;
    isNew?: boolean;
    userAcceptedWarnings?: boolean;
    bypassValidation?: boolean;
    isDeleteLoginIdRecords?: boolean;
    isNewBuRecord?: boolean;
}