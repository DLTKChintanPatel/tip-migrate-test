import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface CommCodeLoginIdRelationUpdateRequestDTO extends BaseRequestDTO {
    isNew?: boolean;
    isUpdate?: boolean;
    isDelete?: boolean;
    commRefNum?: string;
    gcommCodeToLoginRelPk?: number;
    loginId?: string;
}