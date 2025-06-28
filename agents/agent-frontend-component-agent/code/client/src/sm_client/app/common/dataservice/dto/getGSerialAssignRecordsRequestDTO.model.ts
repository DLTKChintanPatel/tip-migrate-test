export interface GetGSerialAssignRecordsRequestDTO {
    workOrder?: string;
    businessUnit?: string;
    operation?: string;
    stepOrder?: number;
    subStepOrder?: number;
    controlMfg?: string;
    startingSerial?: string;
    endingSerial?: string;
    partNumber?: string;
}
