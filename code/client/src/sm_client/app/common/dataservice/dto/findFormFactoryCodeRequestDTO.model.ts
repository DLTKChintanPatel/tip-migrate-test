import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface FindFormFactoryCodeRequestDTO extends BaseRequestDTO {
    description?: string;
    factoryCode?: string;
    moduleType?: string;
    locateCode?: string;
}