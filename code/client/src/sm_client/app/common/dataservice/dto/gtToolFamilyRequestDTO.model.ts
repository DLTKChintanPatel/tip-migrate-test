import { BaseRequestDTO } from "./baseRequestDTO.model";

export interface GtToolFamilyRequestDTO extends BaseRequestDTO {
    toolFamily?: string;
    toolFamilyDesc?: string;
    revision?: number;
    gtGoodCal?: number;
    gtBadCal?: number;
    prcntGoodFreq?: number;
    prcntBadFreq?: number;
    minFreq?: number;
    maxFreq?: number;
    dateModified?: Date;
    whoModified?: string;
    rstatus?: string;
    activateFreqAdj?: string;
    reqCalAdjustment?: string;
    gtCronRunDate?: Date;
    businessUnit?: string;
    isNew?: boolean;
}