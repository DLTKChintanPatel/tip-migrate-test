// LINT_TAG DD134A28ECB366C3550B187EDFDE7E1926A1F0ED03D4C48FD22186C0BC818F1D
'use strict';

import { Component, OnInit, OnDestroy, Inject, ViewChild} from '@angular/core';
import DataService from '../../../../common/dataservice/dataService';
import {UIRouter} from '@uirouter/angular';
import { AssetLimitationQueryService } from './assetLimitationQuery.service';
import {AssetLimitationDomain} from '../assetLimitation.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX} from '../../../../components/common/enums-angular';
import BaseComponentController from '../../../baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';

@Component({
	selector: 'asset-limitation-query',
	templateUrl: './assetLimitationQuery.html'
  })
export class AssetLimitationQuery extends BaseComponentController implements OnInit, OnDestroy {
    assetLimitationQueryService: AssetLimitationQueryService;
    dataService: DataService;
    vari: any[];
    domain: AssetLimitationDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    

    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;

    constructor(assetLimitationQueryService: AssetLimitationQueryService, dataService: DataService, 
        assetLimitationDomain: AssetLimitationDomain, messageDialogBoxService: MessageDialogBoxService, uiRouter : UIRouter, @Inject('$rootScope') rootScope: any) {
        super("assetLimitationQuery", dataService, uiRouter, assetLimitationDomain, rootScope);
        
        this.assetLimitationQueryService = assetLimitationQueryService;
        this.dataService = dataService;
        this.domain = assetLimitationDomain;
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
