// LINT_TAG DD134A28ECB366C3550B187EDFDE7E1926A1F0ED03D4C48FD22186C0BC818F1D
'use strict';

import { Component, OnInit, OnDestroy, Inject, ViewChild} from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import DataService from '../../../../../common/dataservice/dataService';
import {UIRouter} from '@uirouter/angular';
import { ViewConsumableTransactionsQueryService } from './viewConsumableTransactionsQuery.service';
import {ViewConsumableTransactionsDomain} from '../viewConsumableTransactions.domain';
import MessageDialogBoxService from '../../../../messageDialogBox/messageDialogBox.service';
import {CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX} from '../../../../../components/common/enums-angular';
import BaseComponentController from '../../../../baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from '../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';

@Component({
	selector: 'view-consumable-transactions-query',
	templateUrl: './viewConsumableTransactionsQuery.html'
  })
export class ViewConsumableTransactionsQuery extends BaseComponentController implements OnInit, OnDestroy {
    viewConsumableTransactionsQueryService: ViewConsumableTransactionsQueryService;
    dataService: DataService;
    vari: any[];
    domain: ViewConsumableTransactionsDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    

    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;

    constructor(viewConsumableTransactionsQueryService: ViewConsumableTransactionsQueryService, dataService: DataService, 
        viewConsumableTransactionsDomain: ViewConsumableTransactionsDomain, messageDialogBoxService: MessageDialogBoxService, uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super("viewConsumableTransactionsQuery", dataService, uiRouter, viewConsumableTransactionsDomain, tipSharedService);
        
        this.viewConsumableTransactionsQueryService = viewConsumableTransactionsQueryService;
        this.dataService = dataService;
        this.domain = viewConsumableTransactionsDomain;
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
