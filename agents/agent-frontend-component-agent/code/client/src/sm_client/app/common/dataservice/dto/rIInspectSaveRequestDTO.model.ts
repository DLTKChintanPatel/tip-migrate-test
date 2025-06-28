import { BaseInterface } from '../domain/baseInterface.model';
import { RequestDTO } from '../dto/requestDTO.model';
import { RICriteriaRecordDTO } from '../dto/rICriteriaRecordDTO.model';
export class RIInspectSaveRequestDTO implements RequestDTO {
    businessUnit?: string;
    risn?: number;
    riCriteriaRecords?: RICriteriaRecordDTO[];
    userAcceptedWarnings?: string[];
    disableValidation?: boolean;
    inspOrigin?: string;

    // For Ui use only
    isCriteriaRowSaving? : boolean;
}