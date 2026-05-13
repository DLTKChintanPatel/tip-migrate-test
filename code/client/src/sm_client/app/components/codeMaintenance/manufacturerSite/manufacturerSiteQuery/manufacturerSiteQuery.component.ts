'use strict';
import { Component, ViewChild} from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';import { ManufacturerSiteQueryService } from './manufacturerSiteQuery.service';
import {ManufacturerSiteDomain} from '../manufacturerSite.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX} from '../../../../components/common/enums-angular';
import BaseComponentController from '../../../baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import {ManufacturerSiteListRequestDTO} from "src/sm_client/app/common/dataservice/dto/manufacturerSiteListRequestDTO.model";
import {TipSharedService} from "../../../../sharedTools/tipSharedService.service";
import { FormsModule } from '@angular/forms';
import { GenericCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.component';
@Component({
	selector: 'manufacturer-site-query',
	templateUrl: './manufacturerSiteQuery.html',
    standalone: true,
    imports: [
        FormsModule,
        GenericCodeMaintenanceQueryComponent,
        GenericCodeMaintenanceQueryButtonRowComponent
    ]
})
export class ManufacturerSiteQuery extends BaseComponentController {
    manufacturerSiteQueryService: ManufacturerSiteQueryService;
    angularDataService: AngularDataService;
    domain: ManufacturerSiteDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;
    constructor(manufacturerSiteQueryService: ManufacturerSiteQueryService, angularDataService: AngularDataService, 
        manufacturerSiteDomain: ManufacturerSiteDomain, messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("manufacturerSiteQuery", angularDataService, navigationService, manufacturerSiteDomain, tipSharedService, router);
        
        this.manufacturerSiteQueryService = manufacturerSiteQueryService;
        this.angularDataService = angularDataService;
        this.domain = manufacturerSiteDomain;
        this.messageDialogBoxService = messageDialogBoxService;
    }

    queryData() {
        let params: ManufacturerSiteListRequestDTO = {
            manufactureSite: this.domain.queryData.manufactureSite,
            manufactureSiteDesc: this.domain.queryData.manufactureSiteDesc,
            rStatus: this.domain.queryData.active == true ? "A" : "I",
            businessUnit: this.userData.businessUnit
        };

        this.manufacturerSiteQueryService.getManufacturerSiteList(params)
            .subscribe(data => {
                if (data?.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = data.manufacturerSiteList || [];
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = {};
                    this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
                }
            });
    }
}
