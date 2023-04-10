import { BaseDTO } from '../dto/baseDTO.model';
import { SnSetupDTO } from '../dto/snSetupDTO.model';
export interface TestInspectDefectCodeListRequestDTO extends BaseDTO {
    snSetup?: SnSetupDTO;
    businessUnit?: string;
    operationCode?: string;
    masterBusinessUnit?: string;
    goperationHistPk?: number;
}