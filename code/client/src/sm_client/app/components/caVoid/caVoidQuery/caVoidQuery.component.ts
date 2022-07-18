// LINT_TAG DD134A28ECB366C3550B187EDFDE7E1926A1F0ED03D4C48FD22186C0BC818F1D
'use strict';

import { Component, OnInit, OnDestroy, Inject, ViewChild} from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import DataService from '../../../common/dataservice/dataService';
import {UIRouter} from '@uirouter/angular';
import { CaVoidQueryService } from './caVoidQuery.service';
import {CaVoidDomain} from '../caVoid.domain';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import {CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX} from '../../../components/common/enums-angular';
import BaseComponentController from '../../baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from '../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';

@Component({
	selector: 'ca-void-query',
	templateUrl: './caVoidQuery.html'
  })
export class CaVoidQuery extends BaseComponentController implements OnInit, OnDestroy {
    caVoidQueryService: CaVoidQueryService;
    dataService: DataService;
    vari: any[];
    domain: CaVoidDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    

    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;

    constructor(caVoidQueryService: CaVoidQueryService, dataService: DataService, 
        caVoidDomain: CaVoidDomain, messageDialogBoxService: MessageDialogBoxService, uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super("caVoidQuery", dataService, uiRouter, caVoidDomain, tipSharedService);
        
        this.caVoidQueryService = caVoidQueryService;
        this.dataService = dataService;
        this.domain = caVoidDomain;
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
