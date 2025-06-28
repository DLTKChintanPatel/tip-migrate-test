import { BaseDTO } from '../dto/baseDTO.model';
import { IpType } from '../domain/ipType.model';
export interface IpTypeSaveDeleteRequestDTO extends BaseDTO {
    ipTypeRecord?: IpType;
    businessUnit?: string;
    isCreating?: boolean;
    isUpdating?: boolean;
    isDeleting?: boolean;
    isReactivating?: boolean;
    useHistory?: boolean;
}