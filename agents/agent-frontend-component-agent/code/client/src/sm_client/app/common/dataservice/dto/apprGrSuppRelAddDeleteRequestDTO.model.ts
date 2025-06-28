import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { ApprGrSuppRelRecordDTO } from '../dto/apprGrSuppRelRecordDTO.model';
export interface ApprGrSuppRelAddDeleteRequestDTO extends BaseRequestDTO {
    apprGrSuppRelRecordList?: ApprGrSuppRelRecordDTO[];
    approvalGroup?: string;
}