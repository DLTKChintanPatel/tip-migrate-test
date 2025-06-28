import { DomainBase } from '../domain/domainBase.model';
export interface AcIdAssociation extends DomainBase {
    acIdAssociationPk?: number;
    loginid?: string;
    association?: string;
    associationType?: string;
    dateModified?: string;
    whoModified?: string;
}