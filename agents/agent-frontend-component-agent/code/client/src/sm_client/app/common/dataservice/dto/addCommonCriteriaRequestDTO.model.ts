import { RequestDTO } from '../dto/requestDTO.model';
import { SerialNumberSaveDTO } from '../dto/serialNumberSaveDTO.model';
export interface AddCommonCriteriaRequestDTO extends RequestDTO {
    ipsn?: number;
    businessUnit?: string;
    critCode?: string;
    serialNumbers?: SerialNumberSaveDTO[];
}