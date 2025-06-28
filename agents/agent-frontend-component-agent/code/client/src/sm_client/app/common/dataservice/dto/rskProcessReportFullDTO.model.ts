import {RskProcessReport} from "../domain/rskProcessReport.model";

export interface RskProcessReportFullDTO extends RskProcessReport{
    introText?: string;
    introTextUpdated?: boolean;
    closeText?: string;
    closeTextUpdated?: boolean;
    pageHeaderText?: string;
    pageHeaderTextUpdated?: boolean;
    pageFooterText?: string;
    pageFooterTextUpdated?: boolean;
}