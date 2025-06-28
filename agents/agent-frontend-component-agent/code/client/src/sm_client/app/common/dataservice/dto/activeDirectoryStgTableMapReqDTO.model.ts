import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { ActiveDirectoryAndDatabaseFieldMap } from '../domain/activeDirectoryAndDatabaseFieldMap.model';
export interface ActiveDirectoryStgTableMapReqDTO extends BaseRequestDTO {
    agentName?: string;
    activeDirectoryAndDatabaseFieldMapList?: ActiveDirectoryAndDatabaseFieldMap[];
}