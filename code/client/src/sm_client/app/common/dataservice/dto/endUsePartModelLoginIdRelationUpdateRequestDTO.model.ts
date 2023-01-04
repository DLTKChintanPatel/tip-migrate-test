import { BaseRequestDTO } from './baseRequestDTO.model';

export interface EndUsePartModelLoginIdRelationUpdateRequestDTO extends BaseRequestDTO{
    newRelation?: boolean;
    updateRelation?: boolean;
    deleteRelation?: boolean;
    modelNumber?: string;
    GModelToLoginidRelPk?: number;
    loginId?: string;
    emailRecipient?: string;
}