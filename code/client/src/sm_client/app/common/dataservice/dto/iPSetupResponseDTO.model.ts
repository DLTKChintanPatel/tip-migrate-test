import { BaseDTO } from '../dto/baseDTO.model';
import { IpPwadmin } from '../domain/ipPwadmin.model';
import { IpSetup } from '../domain/ipSetup.model';
export interface IPSetupResponseDTO extends BaseDTO {
    ipPwadmin?: IpPwadmin;
    ipSetup?: IpSetup;
}