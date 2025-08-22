// LINT_TAG DD134A28ECB366C3550B187EDFDE7E1926A1F0ED03D4C48FD22186C0BC818F1D
'use strict';

import { Component, OnInit, OnDestroy, Inject, ViewChild} from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { ManufacturerSiteQueryService } from './manufacturerSiteQuery.service';
import {ManufacturerSiteDomain} from '../manufacturerSite.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX} from '../../../../components/common/enums-angular';
import BaseComponentController from '../../../baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import {ManufacturerSiteListRequestDTO} from "src/sm_client/app/common/dataservice/dto/manufacturerSiteListRequestDTO.model";
import {TipSharedService} from "../../../../sharedTools/tipSharedService.service";
import { GenericCodeMaintenanceComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipCodeMaintenanceModule } from '../../tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceQueryModule } from '../../tipCodeMaintenanceQuery/tipCodeMaintenanceQuery.module';
import { TipCodeMaintenanceQueryButtonRowModule } from '../../tipCodeMaintenanceQueryButtonRow/tipCodeMaintenanceQueryButtonRow.module';

@Component({
	selector: 'manufacturer-site-query',
	templateUrl: './manufacturerSiteQuery.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceQueryModule,
        TipCodeMaintenanceQueryButtonRowModule
    ]
  })
export class ManufacturerSiteQuery extends BaseComponentController implements OnInit, OnDestroy {
    manufacturerSiteQueryService: ManufacturerSiteQueryService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: ManufacturerSiteDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;

    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;

    constructor(manufacturerSiteQueryService: ManufacturerSiteQueryService, angularDataService: AngularDataService, 
        manufacturerSiteDomain: ManufacturerSiteDomain, messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, tipSharedService: TipSharedService) {
        super("manufacturerSiteQuery", angularDataService, navigationService, manufacturerSiteDomain, tipSharedService);
        
        this.manufacturerSiteQueryService = manufacturerSiteQueryService;
        this.angularDataService = angularDataService;
        this.domain = manufacturerSiteDomain;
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

    queryData(){
        let params : ManufacturerSiteListRequestDTO = {
            "manufactureSite":     this.domain.queryData.manufactureSite,
            "manufactureSiteDesc": this.domain.queryData.manufactureSiteDesc,
            "rStatus":             this.domain.queryData.active == true ? "A" : "I",
            "businessUnit":        this.userData.businessUnit,
            "queryLbu":            this.domain.queryData.usingChildren
        };
        this.manufacturerSiteQueryService.getManufacturerSiteList( params )
            .subscribe( data => {
                if ( data.message ) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = data.manufacturerSiteList;
                    this.domain.currentRecordIndex = -1;
                    this.domain.currentSelectedRecord = null;
                    this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
                }
            } );
    }

}
