import { BaseRequestDTO } from './baseRequestDTO.model';

export interface FactoryOperationRelDeleteRequest extends BaseRequestDTO {
    gfactoryOperationRelPk?: number;
    factoryCode?: string;
    operationCode?: string;
}