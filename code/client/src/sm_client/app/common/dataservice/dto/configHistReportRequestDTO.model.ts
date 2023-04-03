
export interface ConfigHistReportRequestDTO {
    businessUnit?: string;
    reportType?: string;
    includeNcs?: boolean;
    generateLabelFiles?: boolean;
    includeComments?: boolean;
    includeCustomSerialNum?: boolean;
    includePartDesc?: boolean;
    includeImageHeader?: boolean;
    reportOptionConfig?: string;
    reportOptionDevice?: string;
    serialNumber?: string;
    partNumber?: string;
    lotCode?: string;
    heatCode?: string;
    dateCode?: string;
    traceCode?: string;
    workOrder?: string;
    reportSetupType?: string;
    levelLimit?: number;
    limitNoOfLvls?: boolean;
}