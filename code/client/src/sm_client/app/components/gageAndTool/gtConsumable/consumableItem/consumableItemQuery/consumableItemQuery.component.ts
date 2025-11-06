'use strict';

import { Component, OnInit, OnDestroy, Inject, ViewChild} from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../services/navigation.service';
import { Router } from '@angular/router';import { ConsumableItemQueryService } from './consumableItemQuery.service';
import {ConsumableItemDomain} from '../consumableItem.domain';
import MessageDialogBoxService from '../../../../messageDialogBox/messageDialogBox.service';
import {CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX} from 'src/sm_client/app/components/common/enums-angular';
import BaseComponentController from '../../../../baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { AssetCategoryFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/assetCategoryFindForm/assetCategoryFindForm.component';
import { ManufacturerFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/manufacturerFindForm/manufacturerFindForm.component';
import { GtConsumablesListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtConsumablesListRequestDTO.model';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GenericCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.component';
@Component({
	selector: 'consumable-item-query',
	templateUrl: './consumableItemQuery.html',
    standalone: true,
    imports: [
    CommonModule,
    FormsModule,
    GenericCodeMaintenanceComponent,
    GenericCodeMaintenanceQueryComponent,
    AssetCategoryFindFormComponent,
    ManufacturerFindFormComponent,
    GenericCodeMaintenanceQueryButtonRowComponent,
    TipAttributeDirectivesModule
  ],

  })
export class ConsumableItemQuery extends BaseComponentController implements OnInit, OnDestroy {
    consumableItemQueryService: ConsumableItemQueryService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: ConsumableItemDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;

    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;
    @ViewChild(AssetCategoryFindFormComponent) assetCategoryFindFormComponent: AssetCategoryFindFormComponent;
    @ViewChild(ManufacturerFindFormComponent) manufacturerFindFormComponent: ManufacturerFindFormComponent;

    constructor(consumableItemQueryService: ConsumableItemQueryService, angularDataService: AngularDataService, 
        consumableItemDomain: ConsumableItemDomain, messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("consumableItemQuery", angularDataService, navigationService, consumableItemDomain, tipSharedService, router);
        
        this.consumableItemQueryService = consumableItemQueryService;
        this.angularDataService = angularDataService;
        this.domain = consumableItemDomain;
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

    openAssetCategoryFindForm() : void {
        this.assetCategoryFindFormComponent.showFindForm();
    }

    assetCategoryFindFormClickOK(data) : void {
        this.domain.queryData.category = data[0].caCategory;
    }

    openManufacturerFindForm() : void {
        this.manufacturerFindFormComponent.showFindForm();
    }

    manufacturerFindFormClickOK(data) : void {
        this.domain.queryData.manufacturer = data[0].manufacturer;
    }

    queryData(){
        let params : GtConsumablesListRequestDTO = {
            ...this.domain.queryData,
            rStatus:      this.domain.queryData.active ? "A" : "I",
            businessUnit: this.userData.businessUnit,
        };
        this.consumableItemQueryService.getConsumableItemList(params).subscribe(data =>{
            if (data?.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.originalGridData = data?.consumableItemList ? data.consumableItemList : [];
                this.domain.currentSelectedRecord = {};
                this.domain.gridSettings = {};
                this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
            }
        });
    }

}
