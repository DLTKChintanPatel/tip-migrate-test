import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface ListCommCodeRequestDTO extends BaseRequestDTO {
    commRefNum?: string;
    commDesc?: string;
    RStatus?: string;
    opportunityCount?: number;
    loginId?: string;
    clauseCode?: string;
}