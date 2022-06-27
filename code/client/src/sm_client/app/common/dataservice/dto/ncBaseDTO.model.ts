import { BaseDTO } from './baseDTO.model';

export interface NcBaseDTO extends BaseDTO {
    loginId?: string;
    businessUnit?: string;
    ncsn?: number;
    ncType?: string;
    message?: string;
    modLinkFrom?: string;
    disposition?: string;
    ncLabelVersion?: number;
}