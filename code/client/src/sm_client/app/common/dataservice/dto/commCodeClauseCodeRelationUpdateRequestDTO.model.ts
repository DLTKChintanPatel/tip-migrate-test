import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface CommCodeClauseCodeRelationUpdateRequestDTO extends BaseRequestDTO {
    isNew?: boolean;
    isUpdate?: boolean;
    isDelete?: boolean;
    commRefNum?: string;
    clauseCode?: string;
    gcommCodeToClauseRelPk?: number;
    origBusinessUnit?: string;
}