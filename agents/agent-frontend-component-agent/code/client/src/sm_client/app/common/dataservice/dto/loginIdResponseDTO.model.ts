import { BaseDTO } from '../dto/baseDTO.model';
import { AcIdsDTO } from '../dto/acIdsDTO.model';
import { GCountryCode } from '../domain/gCountryCode.model';
import { AcIdAssociation } from '../domain/acIdAssociation.model';
import { CurrentBusinessUnitDTO } from '../dto/currentBusinessUnitDTO.model';
export interface LoginIdResponseDTO extends BaseDTO {
    acIds?: AcIdsDTO;
    countryCodeList?: GCountryCode[];
    associationList?: AcIdAssociation[];
    currentBusinessUnit?: CurrentBusinessUnitDTO;
}