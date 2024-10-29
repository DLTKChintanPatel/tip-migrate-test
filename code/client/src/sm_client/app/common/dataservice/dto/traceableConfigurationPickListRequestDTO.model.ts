import { UserLoginResponseDTO } from '../dto/userLoginResponseDTO.model';
export interface TraceableConfigurationPickListRequestDTO extends UserLoginResponseDTO {
    workOrder?: string;
    partNumber?: string;
    serialNumber?: string;
    receiverNumber?: string;
    lotCode?: string;
    dateCode?: string;
    traceCode?: string;
    heatCode?: string;
    componentBomConfigID?: string;
    inventoryItemNumber?: string;
    validateLotCode?: boolean;
    validateDateCode?: boolean;
    validateTraceCode?: boolean;
    validateHeatCode?: boolean;
    validateReceiverNumber?: boolean;
    validateWorkOrder?: boolean;
    validateSerialNumber?: boolean;
    validatePartNumber?: boolean;
    id?: number;
    llSupplyType?: string;
    shelfLifeExpiration?: string;
    shelfLifeWipExpiration?: string;
    shelfLifeExpireValidate?: boolean;
    shelfLifeWipExpireValidate?: boolean;
    validateInventoryItemNumber?: boolean;
}