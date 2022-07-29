// LINT_TAG AD297A7B188754B1AB745D053DBD1008B51CF0468BD9115AFBF4BC075B97CCDB
'use strict';
import {Injectable} from "@angular/core";
import {EventQueueService} from "../../../../appEvent/event.queue.service";

export type CaReportsDomainEventTypes = "";

@Injectable({
  providedIn: 'root',
})
export class CaReportsDomain extends EventQueueService<CaReportsDomainEventTypes, any> implements DomainInterface{
    businessUnit: string;
    buIndependent: boolean;
    menuAccessKey: string;
    viewOnly: boolean;
    supplierRestrictionObj: any;
    activeCaTypes: string [];
    allCaTypes: string [];
    downloadReportScope: any;
    reportType: string;
    reportTypeSelectionModal: any;

    constructor () {
        super();
        this.menuAccessKey = 'ACfrmAcTempEmpty330';
        this.clear();
    }

    onBusinessUnitUpdated(userData: any) {
        this.businessUnit = userData.businessUnit
    }

    shouldClear(userData: any): boolean {
        return (!userData || !this.businessUnit || this.businessUnit !== userData.businessUnit);
    }

    clear () {}

}
