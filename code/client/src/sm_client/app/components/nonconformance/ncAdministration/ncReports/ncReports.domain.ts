// LINT_TAG AD297A7B188754B1AB745D053DBD1008B51CF0468BD9115AFBF4BC075B97CCDB
'use strict';

import { Injectable } from '@angular/core';
import { EventQueueService } from 'src/sm_client/app/appEvent/event.queue.service';
import { DomainEventTypes } from '../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types';
import { DownloadAttachmentHttpParams } from '../../../tipBasicComponents/tip-download-file/tip-download-file.component';

export type NcReportsDomainEventTypes = DomainEventTypes;
@Injectable({
  providedIn: 'root',
})
export class NcReportsDomain  {
    onBusinessUnitUpdated(userData: any) {
        throw new Error('Method not implemented.');
    }
    tmPwadmin: any;
    reportType: ReportType = {};
    downloadReportScope: any;
    downloadParams: DownloadAttachmentHttpParams;
    constructor () {
      // Country code is bu Independent, if your module is not bu independent set false here;
    }


}

export type ReportType = {
    value?: string,
    text?: string
}
