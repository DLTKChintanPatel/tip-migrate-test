// LINT_TAG AD297A7B188754B1AB745D053DBD1008B51CF0468BD9115AFBF4BC075B97CCDB
'use strict';

import { Injectable } from '@angular/core';
import { DomainEventTypes } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types';
import { DownloadAttachmentHttpParams, TipDownloadFileComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.component';

export type NcReportsDomainEventTypes = DomainEventTypes;
@Injectable({
  providedIn: 'root',
})
export class NcReportsDomain  {
    activeNcTypes: string[];
    allNcTypes: string[];
    tmPwadmin: any;
    reportType: ReportType = {};
    downloadParams: DownloadAttachmentHttpParams;
    tipDownloadFileComponent: TipDownloadFileComponent; 
    supplierRestricted: any;
    constructor () {
      // Country code is bu Independent, if your module is not bu independent set false here;
    }

}

export type ReportType = {
    value?: string,
    text?: string
}
