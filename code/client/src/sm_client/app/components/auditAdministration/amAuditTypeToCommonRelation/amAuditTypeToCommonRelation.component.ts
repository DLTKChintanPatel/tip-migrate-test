// LINT_TAG 1B6D4FABD525FDD847D2564C228297CB21D298A2B0D16345F977231F75F1989A
'use strict';
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import DataService from '../../../common/dataservice/dataService';

import {UIRouter} from '@uirouter/angular';
import {AmAuditTypeToCommonRelationService} from './amAuditTypeToCommonRelation.service';
import {AmAuditTypeToCommonRelationDomain} from './amAuditTypeToCommonRelation.domain';
import BaseComponentController from '../../baseComponent.controller';
import { GenericCodeMaintenanceHeaderButtonRowComponent } from '../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component';

@Component({
	selector: 'am-audit-type-to-common-relation',
    templateUrl: './amAuditTypeToCommonRelation.html'
  })
export class AmAuditTypeToCommonRelation extends BaseComponentController implements OnInit, OnDestroy{
    amAuditTypeToCommonRelationService: AmAuditTypeToCommonRelationService;
    dataService: DataService;
    vari: any[];
    domain: AmAuditTypeToCommonRelationDomain;
    uiRouter: UIRouter;
	@ViewChild(GenericCodeMaintenanceHeaderButtonRowComponent) headerButtonRowComponent: GenericCodeMaintenanceHeaderButtonRowComponent;

    constructor(amAuditTypeToCommonRelationService: AmAuditTypeToCommonRelationService, dataService: DataService,
        amAuditTypeToCommonRelationDomain: AmAuditTypeToCommonRelationDomain, uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super("amAuditTypeToCommonRelation", dataService, uiRouter, amAuditTypeToCommonRelationDomain, tipSharedService);

        this.domain = amAuditTypeToCommonRelationDomain;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.amAuditTypeToCommonRelationService = amAuditTypeToCommonRelationService;
        this.vari = this.dataService.returnLanguage();
    }

    ngOnInit(): void {
        super.onInit();
        this.domain.onBusinessUnitUpdated(this.userData);
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}
