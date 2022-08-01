import { BaseInterface } from "./baseInterface.model";

export interface GWorkDays extends BaseInterface {
    GWorkDaysPk?: number;
    calendarDate?: string;
    workDay?: string;
    businessUnit?: string;
}