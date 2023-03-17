import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { ActiveDirectoryConfigurationObj } from '../domain/activeDirectoryConfigurationObj.model';
export interface ActiveDirectoryConnectionTestReqDTO extends BaseRequestDTO {
    activeDirectoryConfigurationObj?: ActiveDirectoryConfigurationObj;
}