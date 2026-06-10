'use strict';
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

import { NavigationService } from '../../services/navigation.service';
import { Router } from '@angular/router';
import {CommodityToCommonRelationService} from './commodityToCommonRelation.service';
import {IpCommodityToCommonRelationDomain} from './commodityToCommonRelation.domain';
import { GenericCodeMaintenanceHeaderButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component';
import { IpCommodityToCommonRelationController } from './ipCommodityToCommonRelationController';
import { DOMAIN_EVENT_TYPES } from 'src/sm_client/app/components/common/enums-angular';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { GenericCodeMaintenanceTabsComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.component';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
@Component({
	selector: 'commodity-to-common-relation',
    templateUrl: './commodityToCommonRelation.html',
    standalone: true,
    imports: [
    CommonModule,
    RouterModule,
    FormsModule,
    GenericCodeMaintenanceComponent,
    GenericCodeMaintenanceHeaderButtonRowComponent,
    GenericCodeMaintenanceTabsComponent
  ],

  })
export class CommodityToCommonRelation extends IpCommodityToCommonRelationController implements OnInit, OnDestroy{
    commodityToCommonRelationService: CommodityToCommonRelationService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: IpCommodityToCommonRelationDomain;
    navigationService: NavigationService;
	@ViewChild(GenericCodeMaintenanceHeaderButtonRowComponent) headerButtonRowComponent: GenericCodeMaintenanceHeaderButtonRowComponent;

    constructor(commodityToCommonRelationService: CommodityToCommonRelationService, angularDataService: AngularDataService,
        commodityToCommonRelationDomain: IpCommodityToCommonRelationDomain,
        navigationService: NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("commodityToCommonRelation", commodityToCommonRelationService, angularDataService, navigationService, commodityToCommonRelationDomain, tipSharedService, router);

        this.domain = commodityToCommonRelationDomain;
        this.angularDataService = angularDataService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.commodityToCommonRelationService = commodityToCommonRelationService;
        this.vari = this.angularDataService.returnLanguage();
        this.navigationService = navigationService;

        this.subscribeToEventQueueService(tipSharedService.appDomain, 'UPDATE_LANG', () => {
            this.vari = this.angularDataService.returnLanguage();
        });
    }

    ngOnInit(): void {
        super.onInit();
        this.domain.onBusinessUnitUpdated(this.userData);
        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.RECORD_CHANGED, () => {
            this.loadIpCommodityCommonCriteriaList();
        })
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
   
}
