
export interface TcFilterRequestDTO {
    businessUnit?: string;
    ulLotCode?: string;
    ulSerialNumber?: string;
    ulHeatCode?: string;
    ulDateCode?: string;
    workOrder?: string;
    ulReceiverNumber?: string;
    ulTraceCode?: string;
    stepOrder?: number;
    ulPartNumber?: string;
    excludeCompletedConfigurations?: boolean;
    lowerLevelElementIdList?: number[];
}