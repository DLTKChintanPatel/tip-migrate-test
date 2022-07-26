import { BaseDTO } from "./baseDTO.model";
import { FactoryOperationRelDTO } from './factoryOperationRelDTO.model';

export interface FactoryOperationDataResponseDTO extends BaseDTO {
    factoryOperationData?: FactoryOperationRelDTO[];
}