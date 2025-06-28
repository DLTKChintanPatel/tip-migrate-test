import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface DeleteGtProcessRowRequestDTO extends BaseRequestDTO {
    deleteCriteria?: boolean;
    gtsn?: number;
    numResultSn?: number;
    critCode?: string;
    critRev?: number;
    critSn?: number;
    critType?: string;
}