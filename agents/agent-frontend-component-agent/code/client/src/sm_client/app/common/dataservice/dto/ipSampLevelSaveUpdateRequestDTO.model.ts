import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { IpSampLevel } from '../domain/ipSampLevel.model';
import { IpMaster } from '../domain/ipMaster.model';
export interface IpSampLevelSaveUpdateRequestDTO extends BaseRequestDTO {
    ipSampLevelList?: IpSampLevel[];
    ipMaster?: IpMaster;
    isCreating?: boolean;
    isDeleting?: boolean;
    isReactivating?: boolean;
    userAcceptedWarnings?: boolean;
}