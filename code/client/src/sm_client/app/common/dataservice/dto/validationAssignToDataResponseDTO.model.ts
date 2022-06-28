
import { AcIds } from '../domain/acIds.model';
import { GApprGroups } from '../domain/gApprGroups.model';
import { BaseDTO } from './baseDTO.model';


export interface validationAssignToDataResponseDTO extends BaseDTO {
    appGroup?: GApprGroups ;
    id?: AcIds ;
}