import { BaseDTO } from '../dto/baseDTO.model';
import { AcIdsDTO } from '../dto/acIdsDTO.model';
import { CurrentBusinessUnitDTO } from '../dto/currentBusinessUnitDTO.model';
import { AcIdAssociation } from '../domain/acIdAssociation.model';
export interface SaveLoginIdResponseDTO extends BaseDTO {
    acIds?: AcIdsDTO;
    currentBusinessUnit?: CurrentBusinessUnitDTO;
    duplicateAssociations?: AcIdAssociation[];
}