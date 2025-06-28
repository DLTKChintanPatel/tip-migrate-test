import { TipBooleanType } from 'src/sm_client/app/types/tipBasicTypes';
import { QSavedQuerySecGrpRel } from '../domain/qSavedQuerySecGrpRel.model';
import { QSavedQueryAcIdRelDTO } from '../dto/qSavedQueryAcIdRelDTO.model';
export interface QSavedQueryDTO {
    id?: number;
    ownerId?: string;
    name?: string;
    qType?: string;
    qDefault?: TipBooleanType;
    qMachine?: TipBooleanType;
    savePublic?: TipBooleanType;
    conditions?: string;
    businessUnit?: string;
    securityGroups?: QSavedQuerySecGrpRel[];
    supervisedLoginId?: string;
    loginIds?: QSavedQueryAcIdRelDTO[];
    additionalProperties?: string;
}