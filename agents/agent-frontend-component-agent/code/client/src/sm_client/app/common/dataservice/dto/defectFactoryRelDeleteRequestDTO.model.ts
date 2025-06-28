import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface DefectFactoryRelDeleteRequestDTO extends BaseRequestDTO {
    gfctryDfctRelPk?: number;
    defectCode?: string;
    factoryCode?: string;
}