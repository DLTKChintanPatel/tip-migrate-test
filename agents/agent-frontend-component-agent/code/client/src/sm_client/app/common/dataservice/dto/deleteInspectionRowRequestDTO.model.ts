import { BaseDTO } from '../dto/baseDTO.model';
export interface DeleteInspectionRowRequestDTO extends BaseDTO {
    deleteCriteria?: boolean;
    businessUnit?: string;
    ipsn?: number;
    numResultSn?: number;
    critCode?: string;
    critRev?: number;
    critSn?: number;
    critType?: string;
}