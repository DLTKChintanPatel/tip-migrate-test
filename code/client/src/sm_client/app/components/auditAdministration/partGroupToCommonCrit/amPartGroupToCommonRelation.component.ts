// LINT_TAG 1B6D4FABD525FDD847D2564C228297CB21D298A2B0D16345F977231F75F1989A
'use strict';
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import DataService from '../../../common/dataservice/dataService';
import {UIRouter} from '@uirouter/angular';
import BaseComponentController from '../../baseComponent.controller';
import { GenericCodeMaintenanceHeaderButtonRowComponent } from '../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component';
import { PartGroupToCommonCritDomain } from './amPartGroupToCommonRelation.domain';
import { PartGroupToCommonCritService } from './amPartGroupToCommonRelation.service';

@Component({
	selector: 'part-group-to-common-crit',
    templateUrl: './amPartGroupToCommonRelation.html'
  })
export class PartGroupToCommonCrit extends BaseComponentController implements OnInit, OnDestroy{
    partGroupToCommonCritService: PartGroupToCommonCritService;
    dataService: DataService;
    vari: any[];
    domain: PartGroupToCommonCritDomain;
    uiRouter: UIRouter;
	@ViewChild(GenericCodeMaintenanceHeaderButtonRowComponent) headerButtonRowComponent: GenericCodeMaintenanceHeaderButtonRowComponent;

    constructor(partGroupToCommonCritService: PartGroupToCommonCritService, dataService: DataService,
        partGroupToCommonCritDomain: PartGroupToCommonCritDomain,
        uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super("partGroupToCommonCrit", dataService, uiRouter, partGroupToCommonCritDomain, tipSharedService);

        this.domain = partGroupToCommonCritDomain;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.partGroupToCommonCritService = partGroupToCommonCritService;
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
