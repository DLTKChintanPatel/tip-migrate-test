// LINT_TAG DD134A28ECB366C3550B187EDFDE7E1926A1F0ED03D4C48FD22186C0BC818F1D
'use strict';

import { Component, OnInit, OnDestroy, ViewChild} from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import {UIRouter} from '@uirouter/angular';
import { TraceElementStatusQueryService } from './traceElementStatusQuery.service';
import {TraceElementStatusDomain} from '../traceElementStatus.domain';
import BaseComponentController from 'src/sm_client/app/components/baseComponent.controller';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { GenericCodeMaintenanceQueryComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { CODE_MAINTENANCE_TABS } from 'src/sm_client/app/components/common/enums-angular';
import DataService from 'src/sm_client/app/common/dataservice/dataService';

@Component({
	selector: 'trace-element-status-query',
	templateUrl: './traceElementStatusQuery.html'
  })
export class TraceElementStatusQuery extends BaseComponentController implements OnInit, OnDestroy {
    traceElementStatusQueryService: TraceElementStatusQueryService;
    dataService: DataService;
    vari: any[];
    domain: TraceElementStatusDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;

    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;

    constructor(traceElementStatusQueryService: TraceElementStatusQueryService, 
            traceElementStatusDomain: TraceElementStatusDomain, tipSharedService: TipSharedService) {
        super("traceElementStatusQuery", tipSharedService.dataService, tipSharedService.uiRouter, traceElementStatusDomain, tipSharedService);
        
        this.traceElementStatusQueryService = traceElementStatusQueryService;
        this.dataService = tipSharedService.dataService;
        this.domain = traceElementStatusDomain;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.uiRouter = tipSharedService.uiRouter;
        this.vari = this.dataService.languageObject;
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    queryData(){
        // Add your query logic here

        // Use following method to navigate to list tab
        this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
    }

}
