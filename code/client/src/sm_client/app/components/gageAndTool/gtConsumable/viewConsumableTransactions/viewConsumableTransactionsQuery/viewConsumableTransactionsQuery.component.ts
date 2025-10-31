'use strict';

import { Component, OnInit, OnDestroy, Inject, ViewChild} from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../services/navigation.service';
import { Router } from '@angular/router';import { ViewConsumableTransactionsQueryService } from './viewConsumableTransactionsQuery.service';
import {ViewConsumableTransactionsDomain} from '../viewConsumableTransactions.domain';
import MessageDialogBoxService from '../../../../messageDialogBox/messageDialogBox.service';
import {CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX} from '../../../../../components/common/enums-angular';
import BaseComponentController from '../../../../baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { GtInventoryTransListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtInventoryTransListRequestDTO.model';
import { WorkOrderFindFormComponent, WorkOrderFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/workOrderFindForm/workOrderFindForm.component';
import { ConsumableInventoryFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/consumableInventoryFindForm/consumableInventoryFindForm.component';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';
import { FormsModule } from '@angular/forms';
import { GenericCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.component';
import { CommonModule } from '@angular/common';
import { TipDateFieldComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.component';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@Component({
	selector: 'view-consumable-transactions-query',
	templateUrl: './viewConsumableTransactionsQuery.html',
    standalone: true,
    imports: [
    CommonModule,
    FormsModule,
    GenericCodeMaintenanceComponent,
    TipDateFieldModule,
    GenericCodeMaintenanceQueryComponent,
    TipDateFieldComponent,
    WorkOrderFindFormComponent,
    ConsumableInventoryFindFormComponent,
    GenericCodeMaintenanceQueryButtonRowComponent,
    TipAttributeDirectivesModule
  ],
    
  })
export class ViewConsumableTransactionsQuery extends BaseComponentController implements OnInit, OnDestroy {
    viewConsumableTransactionsQueryService: ViewConsumableTransactionsQueryService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: ViewConsumableTransactionsDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;

    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;
    @ViewChild(WorkOrderFindFormComponent) workOrderFindForm : WorkOrderFindFormComponent;
    @ViewChild(ConsumableInventoryFindFormComponent) consumableInventoryFindForm : ConsumableInventoryFindFormComponent;

    workOrderMRUValues: string[];
    constructor(viewConsumableTransactionsQueryService: ViewConsumableTransactionsQueryService, angularDataService: AngularDataService, 
        viewConsumableTransactionsDomain: ViewConsumableTransactionsDomain, messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("viewConsumableTransactionsQuery", angularDataService, navigationService, viewConsumableTransactionsDomain, tipSharedService, router);
        
        this.viewConsumableTransactionsQueryService = viewConsumableTransactionsQueryService;
        this.angularDataService = angularDataService;
        this.domain = viewConsumableTransactionsDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;
        this.vari = this.angularDataService.languageObject;
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    openWorkOrderFindForm() {
        this.workOrderFindForm.showFindForm()
    }

    workOrderFindFormClickOk(data: WorkOrderFindFormEvent) {
        this.domain.queryData.workOrder = data.workOrder;
    }

    openConsumableInventoryFindForm() {
        this.consumableInventoryFindForm.showFindForm();
    }

    consumableInventoryFindFormClickOk(data) {
        this.domain.queryData.itemNumber = data[0].itemNumber;
    }

    queryData(){
        if (this.domain.queryData.workOrder) {
            this.angularDataService.addMRUEntry('workOrderMRU', this.domain.queryData.workOrder);
        }
        let params : GtInventoryTransListRequestDTO= {
            ...this.domain.queryData,
            businessUnit: this.userData.businessUnit,
        };
        this.viewConsumableTransactionsQueryService.getViewConsumableTransactionsList(params).subscribe(data =>{
            if (data?.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.originalGridData = data.viewConsumableTransactionsList ? data.viewConsumableTransactionsList : [];
                this.domain.currentSelectedRecord = {};
                this.domain.gridSettings = {};
                this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
            }
        });
    }

}
