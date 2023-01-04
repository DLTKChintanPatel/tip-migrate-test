import {ApqProcessReport} from "../domain/apqProcessReport.model";

export interface ApqProcessReportFullDTO extends ApqProcessReport {
    introText?: string;
    introTextUpdated?: boolean;
    closeText?: string;
    closeTextUpdated?: boolean;
    pageHeaderText?: string;
    pageHeaderTextUpdated?: boolean;
    pageFooterText?: string;
    pageFooterTextUpdated?: boolean;
}