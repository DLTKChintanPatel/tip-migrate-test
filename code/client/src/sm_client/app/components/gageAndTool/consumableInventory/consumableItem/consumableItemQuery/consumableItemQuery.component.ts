// LINT_TAG DD134A28ECB366C3550B187EDFDE7E1926A1F0ED03D4C48FD22186C0BC818F1D
'use strict';

import { Component, OnInit, OnDestroy, Inject, ViewChild} from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import DataService from '../../../../../common/dataservice/dataService';
import {UIRouter} from '@uirouter/angular';
import { ConsumableItemQueryService } from './consumableItemQuery.service';
import {ConsumableItemDomain} from '../consumableItem.domain';
import MessageDialogBoxService from '../../../../messageDialogBox/messageDialogBox.service';
import {CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX} from '../../../../../components/common/enums-angular';
import BaseComponentController from '../../../../baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from '../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { AssetCategoryFindFormComponent } from '../../../../common/findFormAngular/assetCategoryFindForm/assetCategoryFindForm.component';
import { ManufacturerFindFormComponent } from '../../../../common/findFormAngular/manufacturerFindForm/manufacturerFindForm.component';
import { GtConsumablesListRequestDTO } from '../../../../../common/dataservice/dto/gtConsumablesListRequestDTO.model';


@Component({
	selector: 'consumable-item-query',
	templateUrl: './consumableItemQuery.html'
  })
export class ConsumableItemQuery extends BaseComponentController implements OnInit, OnDestroy {
    consumableItemQueryService: ConsumableItemQueryService;
    dataService: DataService;
    vari: any[];
    domain: ConsumableItemDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    

    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;
    @ViewChild(AssetCategoryFindFormComponent) assetCategoryFindFormComponent: AssetCategoryFindFormComponent;
    @ViewChild(ManufacturerFindFormComponent) manufacturerFindFormComponent: ManufacturerFindFormComponent;

    constructor(consumableItemQueryService: ConsumableItemQueryService, dataService: DataService, 
        consumableItemDomain: ConsumableItemDomain, messageDialogBoxService: MessageDialogBoxService, uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super("consumableItemQuery", dataService, uiRouter, consumableItemDomain, tipSharedService);
        
        this.consumableItemQueryService = consumableItemQueryService;
        this.dataService = dataService;
        this.domain = consumableItemDomain;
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
