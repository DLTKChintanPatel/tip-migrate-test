'use strict';

import { Component, OnInit, OnDestroy, Inject, ViewChild} from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../services/navigation.service';
import { Router } from '@angular/router';import { ConsumableInventoryQueryService } from './consumableInventoryQuery.service';
import {ConsumableInventoryDomain} from '../consumableInventory.domain';
import MessageDialogBoxService from '../../../../messageDialogBox/messageDialogBox.service';
import {CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX} from '../../../../../components/common/enums-angular';
import BaseComponentController from '../../../../baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { ConsumableItemFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/consumableItemFindForm/consumableItemFindForm.component';
import { StockRoomLocFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/stockRoomLocFindForm/stockRoomLocFindForm.component';
import { GtInventoryListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtInventoryListRequestDTO.model';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { GenericCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.component';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@Component({
	selector: 'consumable-inventory-query',
	templateUrl: './consumableInventoryQuery.html',
    standalone: true,
    imports: [
    CommonModule,
    FormsModule,
    GenericCodeMaintenanceComponent,
    TipDateFieldModule,
    GenericCodeMaintenanceQueryComponent,
    ConsumableItemFindFormComponent,
    StockRoomLocFindFormComponent,
    GenericCodeMaintenanceQueryButtonRowComponent,
    TipAttributeDirectivesModule
  ],
    
  })
export class ConsumableInventoryQuery extends BaseComponentController implements OnInit, OnDestroy {
    consumableInventoryQueryService: ConsumableInventoryQueryService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: ConsumableInventoryDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;

    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;
    @ViewChild(ConsumableItemFindFormComponent) consumableFindFormComponent: ConsumableItemFindFormComponent;
    @ViewChild(StockRoomLocFindFormComponent) stockRoomLocationFindFormComponent: StockRoomLocFindFormComponent;

    constructor(consumableInventoryQueryService: ConsumableInventoryQueryService, angularDataService: AngularDataService, 
        consumableInventoryDomain: ConsumableInventoryDomain, messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("consumableInventoryQuery", angularDataService, navigationService, consumableInventoryDomain, tipSharedService, router);
        
        this.consumableInventoryQueryService = consumableInventoryQueryService;
        this.angularDataService = angularDataService;
        this.domain = consumableInventoryDomain;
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

    openConsumableItemFindForm() {
        this.consumableFindFormComponent.showFindForm();
    }

    consumableItemFindFormClickOK(data) {
        this.domain.queryData.itemNumber = data[0].itemNumber;
    }

    openStockRoomLocationFindForm() {
        this.stockRoomLocationFindFormComponent.showFindForm();
    }

    stockLocationFindFormClickOK(data) {
        this.domain.queryData.location = data[0].location;
    }

    queryData(){
        let params : GtInventoryListRequestDTO = {
            ...this.domain.queryData,
            rStatus:      this.domain.queryData.active ? "A" : "I",
            businessUnit: this.userData.businessUnit,
        };
        this.consumableInventoryQueryService.getConsumableInventoryList(params).subscribe(data =>{
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.originalGridData = data.consumableInventoryList ? data.consumableInventoryList : [];
                this.domain.currentSelectedRecord = {};
                this.domain.gridSettings = {};
                this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
            }
        });
    }

}
