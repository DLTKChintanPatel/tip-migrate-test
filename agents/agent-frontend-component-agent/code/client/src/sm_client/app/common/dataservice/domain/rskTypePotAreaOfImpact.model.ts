import { DomainBase } from '../domain/domainBase.model';
export interface RskTypePotAreaOfImpact extends DomainBase {
    rskTypePotAreaOfImpactPk?: number;
    rskType?: string;
    potentialAreasOfImpactName?: string;
    businessUnit?: string;
    origBusinessUnit?: string;
}