import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface IpMasterRelationQueryDTO extends BaseRequestDTO {
    partNumber?: string;
    operationCode?: string;
    currLevel?: string;
    prevLevel?: string;
    changeDirection?: string;
    changeId?: string;
    changeSource?: string;
    changeReason?: string;
    currentLevelRevision?: number;
    changeDateFrom?: string;
    changeDateTo?: string;
    discontinue?: string;
    useAsSamp?: string;
}