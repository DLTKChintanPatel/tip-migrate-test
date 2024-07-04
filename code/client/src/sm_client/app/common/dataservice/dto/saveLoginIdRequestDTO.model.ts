import { AcIdsDTO } from '../dto/acIdsDTO.model';
import { GCountryCode } from '../domain/gCountryCode.model';
import { AcIdAssociation } from '../domain/acIdAssociation.model';
import { CurrentBusinessUnitDTO } from '../dto/currentBusinessUnitDTO.model';
import { AcIdSecgrpRel } from '../domain/acIdSecgrpRel.model';
import { BaseRequestDTO } from './baseRequestDTO.model';
export interface SaveLoginIdRequestDTO extends BaseRequestDTO {
    loginid?: string;
    acIds?: AcIdsDTO;
    addedCountryCodeList?: GCountryCode[];
    deletedCountryCodeList?: GCountryCode[];
    addedAssociationList?: AcIdAssociation[];
    deletedAssociationList?: AcIdAssociation[];
    currentBusinessUnit?: CurrentBusinessUnitDTO;
    securityGroups?: AcIdSecgrpRel[];
    isPersonnelIdRecordModified?: boolean;
    createPersonnelRecord?: boolean;
}