import { BaseDTO } from '../dto/baseDTO.model';
import { ConditionalFieldDTO } from '../dto/conditionalFieldDTO.model';
import { ConditionalOperationDTO } from '../dto/conditionalOperationDTO.model';
export interface ConditionalFormatSetupResultDTO extends BaseDTO {
    fields?: ConditionalFieldDTO[];
    operations?: ConditionalOperationDTO[];
}