import { BaseDTO } from '../dto/baseDTO.model';
export interface StandardDispRequestDTO extends BaseDTO {
    businessUnit?: string;
    masterBusinessUnit?: string;
    useNcFactoryRelationship?: boolean;
    factoryCode?: string;
}