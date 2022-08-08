import {CmProcessReport} from "../domain/cmProcessReport.model";

export interface CmProcessReportFullDTO extends CmProcessReport {
    introTextUpdated?: boolean;
    closeTextUpdated?: boolean;
    pageHeaderTextUpdated?: boolean;
    pageFooterTextUpdated?: boolean;
}