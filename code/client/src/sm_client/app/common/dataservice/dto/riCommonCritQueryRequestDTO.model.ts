export interface RiCommonCritQueryRequestDTO {
    critCode?: string;
    critDesc?: string;
    classification?: string;
    revisedDateFrom?: Date;
    revisedDateTo?: Date;
    revisedBy?: string;
    skillLevel?: string;
    accountabilityType?: string;
    businessUnit?: string;
    includeChildBu?: number;
    machineDataDeviceId?: string;
}