import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { RiCriteria } from '../domain/riCriteria.model';
import { RiCritRequiredTools } from '../domain/riCritRequiredTools.model';
import { CustomElementCreateRequestDTO } from '../dto/customElementCreateRequestDTO.model';
export interface SaveDeleteRiSpecCritRequestDTO extends BaseRequestDTO {
    critRecord?: RiCriteria;
    businessUnit?: string;
    isCreating?: boolean;
    isUpdating?: boolean;
    isDeleting?: boolean;
    isReactivating?: boolean;
    userAcceptedWarnings?: string[];
    requiredToolsList?: RiCritRequiredTools[];
    customElement?: CustomElementCreateRequestDTO;
    isFromQIF?: boolean;
    isFromApi?: boolean;
}