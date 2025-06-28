import { BaseInterface } from "../domain/baseInterface.model";

export interface SfeMaterialAllocationDTO extends BaseInterface {
    workOrder?: string;
    coolerExpirationDate?: string;
    remainingCoolerMinutes?: number;
    matHandlingExpLifeDate?: string;
    shelfLifeExpirationDate?: string;
    shelfLifeWipExpirationDate?: string;
    roomTemperatureExpirationDate?: string;
}