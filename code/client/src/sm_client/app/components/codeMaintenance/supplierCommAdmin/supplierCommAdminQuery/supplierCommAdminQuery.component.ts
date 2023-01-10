// LINT_TAG DD134A28ECB366C3550B187EDFDE7E1926A1F0ED03D4C48FD22186C0BC818F1D
'use strict';

import { Component, OnInit, OnDestroy, Inject, ViewChild} from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import DataService from '../../../../common/dataservice/dataService';
import {UIRouter} from '@uirouter/angular';
import { SupplierCommAdminQueryService } from './supplierCommAdminQuery.service';
import {SupplierCommAdminDomain} from '../supplierCommAdmin.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX} from '../../../../components/common/enums-angular';
import BaseComponentController from '../../../baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';

@Component({
	selector: 'supplier-comm-admin-query',
	templateUrl: './supplierCommAdminQuery.html'
  })
export class SupplierCommAdminQuery extends BaseComponentController implements OnInit, OnDestroy {
    supplierCommAdminQueryService: SupplierCommAdminQueryService;
    dataService: DataService;
    vari: any[];
    domain: SupplierCommAdminDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    

    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;

    constructor(supplierCommAdminQueryService: SupplierCommAdminQueryService, dataService: DataService, 
        supplierCommAdminDomain: SupplierCommAdminDomain, messageDialogBoxService: MessageDialogBoxService, uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super("supplierCommAdminQuery", dataService, uiRouter, supplierCommAdminDomain, tipSharedService);
        
        this.supplierCommAdminQueryService = supplierCommAdminQueryService;
        this.dataService = dataService;
        this.domain = supplierCommAdminDomain;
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
