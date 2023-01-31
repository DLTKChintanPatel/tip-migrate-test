import { BaseDTO } from "./baseDTO.model";

export interface CustomElementDTO extends BaseDTO {
    isDataModified?: boolean;
    customGrid?: any;
    recordAssetGroupsGrid?: any;
    operationCodeCollectionPk?: any;
    operationCodeEvaluated?: any;
    subStepOrder?: any;
    stepOrder?: any;
    maxDuration?: any;
    minDuration?: any;
    warnPriorToFailure?: any;
    warnMinutes?: any;
    elementId?: number;
    guiElementsPk?: number;
    label?: string;
    elementType?: string;
    attributes?: string;
    mruCapable?: string;
    isRequired?: string;
    isLocked?: string;
    canFlowOver?: string;
    screenName?: string;
    groupName?: string;
    whoModified?: string;
    dateModified?: string;
    revision?: number;
    businessUnit?: string;
    appliesToOperation?: string;
    appliesToAM?: string;
    appliesToCA?: string;
    appliesToCH?: string;
    appliesToDM?: string;
    appliesToGT?: string;
    appliesToIP?: string;
    appliesToNC?: string;
    appliesToRI?: string;
    appliesToSN?: string;
    appliesToSR?: string;
    appliesToAPQ?: string;
    appliesToRSK?: string;
    appliesToFME?: string;
    appliesToCM?: string;
    appliesToFleetManagement?: string;
    dataCaptureLevel?: string;
    carryForwardData?: string;
    machineCapable?: string;
    machineDataRetrievalMethod?: string;
    machineDataDeviceId?: string;
    machineDataTestName?: string;
    rstatus?: string;
    toleranceValidation?: string;
    segmentStyle?: string;
    segmentStyleFormData?: string;
    segmentStyleHours?: string;
    segmentStyleUse?: string;

    // for client side usage
    isCustomElement?: boolean;
    
}