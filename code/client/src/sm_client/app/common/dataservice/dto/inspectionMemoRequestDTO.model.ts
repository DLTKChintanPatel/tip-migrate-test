import { MemoRequestDTO } from '../dto/memoRequestDTO.model';
export interface InspectionMemoRequestDTO {
    critType?: string;
    critSN?: number;
    critCode?: string;
    critRev?: number;
    businessUnit?: string;
    reqCritApproval?: string;
    memoRequestDTO?: MemoRequestDTO;
}