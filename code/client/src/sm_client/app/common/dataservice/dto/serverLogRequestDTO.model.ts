import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { ModuleLogLevelDTO } from '../dto/moduleLogLevelDTO.model';
export interface ServerLogRequestDTO extends BaseRequestDTO {
    module?: string;
    moduleLogLevelList?: ModuleLogLevelDTO[];
    logLevel?: string;
    requestType?: string;
    logDuration?: number;
}