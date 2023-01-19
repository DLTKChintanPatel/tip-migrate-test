import { TCMWORelationChildDTO } from '../dto/tCMWORelationChildDTO.model';
export interface TCMWORelationDTO extends TCMWORelationChildDTO {
    tcmWoRelationPk?: number;
    parentWorkOrder?: string;
    revisedBy?: string;
    revisedAt?: string;
}