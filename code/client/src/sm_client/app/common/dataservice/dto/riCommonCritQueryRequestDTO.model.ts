export interface RiCommonCritQueryRequestDTO {
    critCode?: string;
    critDesc?: string;
    classification?: string;
    revisedDateFrom?: Date | string;
    revisedDateTo?: Date | string;
    revisedBy?: string;
    skillLevel?: string;
    accountabilityType?: string;
    businessUnit?: string;
    includeChildBu?: boolean;
    machineDataDeviceId?: string;
    queryRecordFromHistory?: string;
}