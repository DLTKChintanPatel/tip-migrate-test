import { DomainBase } from '../domain/domainBase.model';
export interface RiSubTierAssociation extends DomainBase {
    riSubTierAssociationPk?: number;
    riRecordPk?: number;
    businessUnit?: string;
    subTierName?: string;
    subTierNumber?: string;
    revisedBy?: string;
    dateRevised?: string;
    riRecordRevision?: number;
    rstatus?: string;
}