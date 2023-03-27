import { RequestDTO } from '../dto/requestDTO.model';
export interface RIDeleteCriteriaRequestDTO extends RequestDTO {
    businessUnit?: string;
    risn?: number;
    deleteCriteria?: boolean;
    riResultPk?: number;
    riNumResultPk?: number;
    inspOrigin?: string;
}