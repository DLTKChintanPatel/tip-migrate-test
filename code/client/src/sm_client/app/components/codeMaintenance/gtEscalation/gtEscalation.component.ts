'use strict';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import {UIRouter} from '@uirouter/angular';
import {GtEscalationDomain} from './gtEscalation.domain';
import { GtEscalationService } from './gtEscalation.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import DataService from 'src/sm_client/app/common/dataservice/dataService';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { GenericCodeMaintenanceHeaderButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component';
import BaseComponentController from 'src/sm_client/app/components/baseComponent.controller';

@Component({
	selector: 'gt-escalation',
    templateUrl: './gtEscalation.html'
  })
export class GtEscalation extends BaseComponentController implements OnInit, OnDestroy{
    dataService: DataService;
    vari: any[];
    domain: GtEscalationDomain;
	@ViewChild(GenericCodeMaintenanceHeaderButtonRowComponent) headerButtonRowComponent: GenericCodeMaintenanceHeaderButtonRowComponent;

    constructor(private gtEscalationService: GtEscalationService, dataService: DataService,
        gtEscalationDomain: GtEscalationDomain, private messageDialogBoxService: MessageDialogBoxService,
        uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super("gtEscalation", dataService, uiRouter, gtEscalationDomain, tipSharedService);
        this.domain = gtEscalationDomain;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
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