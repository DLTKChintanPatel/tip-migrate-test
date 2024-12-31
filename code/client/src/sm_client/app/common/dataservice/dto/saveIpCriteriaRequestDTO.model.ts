import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { IpCriteria } from '../domain/ipCriteria.model';
import { CustomElementCreateRequestDTO } from '../dto/customElementCreateRequestDTO.model';
export interface SaveIpCriteriaRequestDTO extends BaseRequestDTO {
    critRecord?: IpCriteria;
    businessUnit?: string;
    isCreating?: boolean;
    isUpdating?: boolean;
    userAcceptedWarnings?: string[];
    customElement?: CustomElementCreateRequestDTO;
    isFromQIF?: boolean;
	isReactivating?: boolean;
}