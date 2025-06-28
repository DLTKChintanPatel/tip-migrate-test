import { BaseDTO } from '../dto/baseDTO.model';
import { GOperation } from '../domain/gOperation.model';
export interface GetSpecInstOperationInfoResponseDTO extends BaseDTO {
    routingOpList?: GOperation[];
    specInstOperation?: GOperation;
}