import { BaseDTO } from "./baseDTO.model";

export interface TCMInventoryPartResponseDTO extends BaseDTO {
    partPlanner?: string;
    partBuyer?: string;
    partDesc?: string;
    supplierName?: string;
    shelfLife?: number;
    msdsNumber?: string;
    shelfLifeWarningDays?: number;
    roomLifeMinutes?: number;
    roomLifeWarningMinutes?: number;
    requalificationLimit?: number;
    requireManufactureDate?: string;
    mslLevel?: string;
    shelfLifeDaysWip?: number;
    coolerLifeMinutes?: number;
    coolerLifeWarningMinutes?: number;
    lifeLimitDays?: number;
    itemMasterUom?: string;
    shelfLifeCalcDateType?: string;
    storageLifeDays: number;
    handlingLifeMinutes: number;
    handlingLifeWarningMinutes: number;
}