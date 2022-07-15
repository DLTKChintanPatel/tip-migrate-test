import { QSavedQuerySecGrpRel } from '../domain/qSavedQuerySecGrpRel.model';
import { QSavedQueryAcIdRelDTO } from '../dto/qSavedQueryAcIdRelDTO.model';
export interface QSavedQueryDTO {
    id?: number;
    ownerId?: string;
    name?: string;
    qType?: string;
    qDefault?: string;
    qMachine?: string;
    savePublic?: string;
    conditions?: string;
    businessUnit?: string;
    securityGroups?: QSavedQuerySecGrpRel[];
    supervisedLoginId?: string;
    loginIds?: QSavedQueryAcIdRelDTO[];
}