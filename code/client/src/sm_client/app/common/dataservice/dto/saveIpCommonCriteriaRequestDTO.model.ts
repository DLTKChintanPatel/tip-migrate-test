import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { IpCommCritWithText } from '../dto/ipCommCritWithText.model';
import { IpCritRequiredTools } from '../domain/ipCritRequiredTools.model';
import { CustomElementCreateRequestDTO } from '../dto/customElementCreateRequestDTO.model';
export interface SaveIpCommonCriteriaRequestDTO extends BaseRequestDTO {
    critRecord?: IpCommCritWithText;
    businessUnit?: string;
    isCreating?: boolean;
    isUpdating?: boolean;
    userAcceptedWarnings?: string[];
    requiredToolsList?: IpCritRequiredTools[];
    customElement?: CustomElementCreateRequestDTO;
    isFromApi?: boolean;
    isReactivating?: boolean;
}