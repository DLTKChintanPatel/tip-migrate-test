import { OverwriteSettings } from "./overwriteSettings.model";
import { SAPAgentServiceName } from "./sapAgentServiceName.model";

export interface SAPOptions {
   
    // CurrentSystemId?: number; // to do
    // CurrentSystem?: string;
    // SAPSystems?: SAPSystems[];

    OverwriteSettings: OverwriteSettings[];
    ScheduleInterval?: boolean;
    ScheduleType?: string;
    LogFileSize?: number;
    AdminLoginId?: string;
    ErrorLoggingName?: string;
    purchaseType?: string;
    bomCategoryTypes?: string;
    itemMasterAllowablePlants?: string;
    workCenterAllowablePlants?: string;
    poLineAllowablePlants?: string;
    poLineAllowableCompanyCodes?: string;
    vendorPurchasingOrganization?: string;
    vendorAllowableCompanyCodes?: string;
    customerAllowableCompanyCodes?: string;
    projectAllowablePlants?: string;
    bomAllowablePlants?: string;
    receiverAllowablePlants?: string;
    inventoryAllowablePlants?: string;
    workOrderAllowablePlants?: string;
    workOrderOrderTypes?: string;
    routingAllowablePlants?: string;
    commodityAllowableMaterials?: string;
    receiverAllowableMovementTypes?: string;
    commodityLanguage?: string;
    itemMasterLanguage?: string;
    allowAblePersonnelNumber?: string;
    repairOrderAllowablePlants?: string;
    repairOrderOrderTypes?: string;
    ActivateWorkOrderPickList?: boolean;
    ActivateWOBOM?: boolean;
    ActivateWORouting?: boolean;
    ActivateWOCustomer?: boolean;
    allowablePersonnelType?: string;
    sapAgentServiceNames?: SAPAgentServiceName;
    

}