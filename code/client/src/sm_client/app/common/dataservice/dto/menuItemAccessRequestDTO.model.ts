import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface MenuItemAccessRequestDTO extends BaseRequestDTO {
    securityGroup?: string;
    businessUnit?: string;
    moduleType?: string;
    acGtsn?: number;
}