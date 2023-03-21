import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface TestInspectionCSVGenerateRequestDTO extends BaseRequestDTO {
    operator?: string;
    operationCode?: string;
    serialNumber?: string;
    partNumber?: string;
    defectCode?: string;
    defectDesc?: string;
    retest?: string;
    comments?: string;
}