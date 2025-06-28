import { BaseDTO } from '../dto/baseDTO.model';
import { RiMaster } from '../domain/riMaster.model';
export interface RiMasterSaveUpdateDeleteRequestDTO extends BaseDTO {
    riMaster?: RiMaster;
    businessUnit?: string;
    isCreating?: boolean;
    isUpdating?: boolean;
    isDeleting?: boolean;
    isReactivating?: boolean;
    manufacturerDisabled?: boolean;
    partFamilyDisabled?: boolean;
    supplierSiteCodeDisabled?: boolean;
    partNumberDisabled?: boolean;
}