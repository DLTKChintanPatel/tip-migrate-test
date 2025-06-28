import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { GFctryDfctRel } from '../domain/gFctryDfctRel.model';
export interface DefectFactoryRelSaveRequestDTO extends BaseRequestDTO {
    gFctryDfctRel?: GFctryDfctRel[];
    defectCode?: string;
    factoryCode?: string;
    oldRecordKey?: number;
}