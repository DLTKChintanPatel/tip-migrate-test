import { AcIdsDTO } from '../dto/acIdsDTO.model';
import { GCountryCode } from '../domain/gCountryCode.model';
import { AcIdAssociation } from '../domain/acIdAssociation.model';
import { CurrentBusinessUnitDTO } from '../dto/currentBusinessUnitDTO.model';
import { AcIdSecgrpRel } from '../domain/acIdSecgrpRel.model';
export interface SaveLoginIdRequestDTO {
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