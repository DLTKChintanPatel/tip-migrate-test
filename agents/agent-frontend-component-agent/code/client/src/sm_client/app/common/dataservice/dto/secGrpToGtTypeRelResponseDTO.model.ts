import { BaseDTO } from '../dto/baseDTO.model';
import { AcGtAccess } from '../domain/acGtAccess.model';
export interface SecGrpToGtTypeRelResponseDTO extends BaseDTO {
    securityGrpToGtTypeRelList?: AcGtAccess[];
    securityGrpToGtTypeRelListAllGroups?: AcGtAccess[];
}