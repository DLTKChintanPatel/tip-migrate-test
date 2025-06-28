import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { RiCommCrit } from '../domain/riCommCrit.model';
import { RiCritRequiredTools } from '../domain/riCritRequiredTools.model';
import { CustomElementCreateRequestDTO } from '../dto/customElementCreateRequestDTO.model';
export interface SaveDeleteRiCommonCritRequestDTO extends BaseRequestDTO {
    critRecord?: RiCommCrit;
    businessUnit?: string;
    isCreating?: boolean;
    isUpdating?: boolean;
    isDeleting?: boolean;
    isReactivating?: boolean;
    useHistory?: boolean;
    userAcceptedWarnings?: string[];
    requiredToolsList?: RiCritRequiredTools[];
    customElement?: CustomElementCreateRequestDTO;
    isFromApi?: boolean;
}