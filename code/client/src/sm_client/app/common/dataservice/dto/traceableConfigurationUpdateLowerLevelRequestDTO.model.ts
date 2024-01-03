import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { LowerConfigurationDTO } from '../dto/lowerConfigurationDTO.model';
export interface TraceableConfigurationUpdateLowerLevelRequestDTO extends BaseRequestDTO {
    businessUnit?: string;
    loginId?: string;
    ulsn?: number;
    ulRev?: number;
    lowerConfigurationList?: LowerConfigurationDTO[];
    allocationStatus?: string;
    fromTransactMaterial?: boolean;
    issuedQuantity?: number;
    gLotLocatorId?: string;
    reasonCode?: string;
    gLotTransactionsPk?: number;
    gSnTransactionsPk?: number;
}
