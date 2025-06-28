import {FmeProcessReport} from "../domain/fmeProcessReport.model";

export interface FmeProcessReportFullDTO extends FmeProcessReport{
    introText?: string;
    introTextUpdated?: boolean;
    closeText?: string;
    closeTextUpdated?: boolean;
    pageHeaderText?: string;
    pageHeaderTextUpdated?: boolean;
    pageFooterText?: string;
    pageFooterTextUpdated?: boolean;
}