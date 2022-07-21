// LINT_TAG DD134A28ECB366C3550B187EDFDE7E1926A1F0ED03D4C48FD22186C0BC818F1D
'use strict';

import { Component, OnInit, OnDestroy, Inject, ViewChild} from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import {UIRouter} from '@uirouter/angular';
import { ProcessToDefectRelationQueryService } from './processToDefectRelationQuery.service';
import {ProcessToDefectRelationDomain} from '../processToDefectRelation.domain';
import DataService from 'src/sm_client/app/common/dataservice/dataService';
import BaseComponentController from 'src/sm_client/app/components/baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { CODE_MAINTENANCE_TABS } from 'src/sm_client/app/components/common/enums-angular';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';

@Component({
	selector: 'process-to-defect-relation-query',
	templateUrl: './processToDefectRelationQuery.html'
  })
export class ProcessToDefectRelationQuery extends BaseComponentController implements OnInit, OnDestroy {
    processToDefectRelationQueryService: ProcessToDefectRelationQueryService;
    dataService: DataService;
    vari: any[];
    domain: ProcessToDefectRelationDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    

    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;

    constructor(processToDefectRelationQueryService: ProcessToDefectRelationQueryService, dataService: DataService, 
        processToDefectRelationDomain: ProcessToDefectRelationDomain, messageDialogBoxService: MessageDialogBoxService, uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super("processToDefectRelationQuery", dataService, uiRouter, processToDefectRelationDomain, tipSharedService);
        
        this.processToDefectRelationQueryService = processToDefectRelationQueryService;
        this.dataService = dataService;
        this.domain = processToDefectRelationDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.uiRouter = uiRouter;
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
