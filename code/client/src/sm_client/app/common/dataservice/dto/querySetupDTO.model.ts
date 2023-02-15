import { QFieldDTO } from '../dto/qFieldDTO.model';
import { QueryOperationDTO } from '../dto/queryOperationDTO.model';
export interface QuerySetupDTO {
    fields?: QFieldDTO[];
    quickFields?: QFieldDTO[];
    operations?: QueryOperationDTO[];
}