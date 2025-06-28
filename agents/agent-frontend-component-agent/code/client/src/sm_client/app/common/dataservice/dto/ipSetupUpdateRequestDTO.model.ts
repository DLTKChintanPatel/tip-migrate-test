import { BaseDTO } from '../dto/baseDTO.model';
import { IpSetup } from '../domain/ipSetup.model';
export interface IpSetupUpdateRequestDTO extends BaseDTO {
    isUpdating?: boolean;
    isCreating?: boolean;
    ipSetup?: IpSetup;
    businessUnit?: string;
}