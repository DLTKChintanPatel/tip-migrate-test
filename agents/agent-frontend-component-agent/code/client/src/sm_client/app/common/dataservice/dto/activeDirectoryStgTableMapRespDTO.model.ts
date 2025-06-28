import { BaseDTO } from '../dto/baseDTO.model';
import { ActiveDirectoryAndDatabaseFieldMap } from '../domain/activeDirectoryAndDatabaseFieldMap.model';
export interface ActiveDirectoryStgTableMapRespDTO extends BaseDTO {
    activeDirectoryAndDatabaseFieldMapList?: ActiveDirectoryAndDatabaseFieldMap[];
    activeDirectoryAttributesList?: string[];
}