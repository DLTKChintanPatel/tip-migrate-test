import { BaseDTO } from '../dto/baseDTO.model';
import { RiSubTierAssociation } from '../domain/riSubTierAssociation.model';
export interface AssociatedSubTierListResponseDTO extends BaseDTO {
    subtiers?: RiSubTierAssociation[];
}