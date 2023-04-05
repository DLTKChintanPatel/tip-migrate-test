// LINT_TAG 1B6D4FABD525FDD847D2564C228297CB21D298A2B0D16345F977231F75F1989A
'use strict';
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import DataService from '../../common/dataservice/dataService';

import {UIRouter} from '@uirouter/angular';
import {CommodityToCommonRelationService} from './commodityToCommonRelation.service';
import {IpCommodityToCommonRelationDomain} from './commodityToCommonRelation.domain';
import { GenericCodeMaintenanceHeaderButtonRowComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component';
import { IpCommodityToCommonRelationController } from './ipCommodityToCommonRelationController';
import { DOMAIN_EVENT_TYPES } from '../common/enums-angular';

@Component({
	selector: 'commodity-to-common-relation',
    templateUrl: './commodityToCommonRelation.html'
  })
export class CommodityToCommonRelation extends IpCommodityToCommonRelationController implements OnInit, OnDestroy{
    commodityToCommonRelationService: CommodityToCommonRelationService;
    dataService: DataService;
    vari: any[];
    domain: IpCommodityToCommonRelationDomain;
    uiRouter: UIRouter;
	@ViewChild(GenericCodeMaintenanceHeaderButtonRowComponent) headerButtonRowComponent: GenericCodeMaintenanceHeaderButtonRowComponent;

    constructor(commodityToCommonRelationService: CommodityToCommonRelationService, dataService: DataService,
        commodityToCommonRelationDomain: IpCommodityToCommonRelationDomain,
        uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super("commodityToCommonRelation", commodityToCommonRelationService, dataService, uiRouter, commodityToCommonRelationDomain, tipSharedService);

        this.domain = commodityToCommonRelationDomain;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.commodityToCommonRelationService = commodityToCommonRelationService;
        this.vari = this.dataService.returnLanguage();
        this.uiRouter = uiRouter;

        this.subscribeToEventQueueService(tipSharedService.appDomain, 'UPDATE_LANG', () => {
            this.vari = this.dataService.returnLanguage();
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
