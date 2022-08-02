// LINT_TAG AD297A7B188754B1AB745D053DBD1008B51CF0468BD9115AFBF4BC075B97CCDB
'use strict';

import { Injectable } from '@angular/core';
import { EventQueueService } from 'src/sm_client/app/appEvent/event.queue.service';
import { TempEmptyModel } from 'src/sm_client/app/common/dataservice/domain/tempEmptyModel.model';
import { DomainEventTypes, TabInfo } from '../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceUtils } from '../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils';
import { GridComponent } from '../../../tipBasicComponents/grid/grid.component';


export type RiFaiReportDomainEventTypes = DomainEventTypes;

@Injectable({
  providedIn: 'root',
})
export class RiFaiReportDomain extends EventQueueService<RiFaiReportDomainEventTypes, any> implements DomainInterface {
    currentRecordIndex: number;
    currentGridResults: (TempEmptyModel) [];
    recordEdited: boolean;
    currentSelectedRecord: TempEmptyModel;
    originalGridData: (TempEmptyModel) [];
    newRecord: boolean;
    queryData: { active: boolean; usingChildren: boolean;}; //Add properties, or create a separate type for queryData
    businessUnit: string;
    dataGrid: GridComponent;
    gridSettings: any;
    buIndependent: boolean;
    menuAccessKey: string;
    tabInfoList: TabInfo[];
    viewOnly: boolean;

    constructor () {
        super();
        this.clear();
    }

    onBusinessUnitUpdated(userData: any) {
        this.businessUnit = userData.businessUnit
    }

    shouldClear(userData: any): boolean {
        return !this.isBuIndependent() && (!userData || !this.businessUnit || this.businessUnit !== userData.businessUnit);
    }

    clear () {
        this.queryData = {
            active: true,
            usingChildren: false
        };
        this.recordEdited = false;
        this.newRecord = false;
        this.originalGridData = [];
        this.currentGridResults = [];
        this.currentSelectedRecord = null;
    }

   
    isBuIndependent() {
        return this.buIndependent;
    }
}
