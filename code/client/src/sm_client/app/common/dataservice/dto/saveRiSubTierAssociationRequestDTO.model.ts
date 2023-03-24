import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { RiSubTierAssociation } from '../domain/riSubTierAssociation.model';
export interface SaveRiSubTierAssociationRequestDTO extends BaseRequestDTO {
    riSubTierAssociations?: RiSubTierAssociation[];
    riRecordPk?: number;
    riRecordRevision?: number;
}