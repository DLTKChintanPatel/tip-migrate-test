import { BaseDTO } from '../dto/baseDTO.model';
import { IpSetup } from '../domain/ipSetup.model';
export interface IpSetupListResponseDTO extends BaseDTO {
    ipSetupList?: IpSetup[];
}