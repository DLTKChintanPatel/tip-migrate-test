'use strict';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import {UIRouter} from '@uirouter/angular';
import {CmEscalationDomain} from './cmEscalation.domain';
import { CmEscalationService } from './cmEscalation.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import DataService from 'src/sm_client/app/common/dataservice/dataService';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { GenericCodeMaintenanceHeaderButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component';
import BaseComponentController from 'src/sm_client/app/components/baseComponent.controller';

@Component({
	selector: 'cm-escalation',
    templateUrl: './cmEscalation.html'
  })
export class CmEscalation extends BaseComponentController implements OnInit, OnDestroy{
    dataService: DataService;
    vari: any[];
    domain: CmEscalationDomain;
	@ViewChild(GenericCodeMaintenanceHeaderButtonRowComponent) headerButtonRowComponent: GenericCodeMaintenanceHeaderButtonRowComponent;

    constructor(private cmEscalationService: CmEscalationService, dataService: DataService,
        cmEscalationDomain: CmEscalationDomain, private messageDialogBoxService: MessageDialogBoxService,
        uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super("cmEscalation", dataService, uiRouter, cmEscalationDomain, tipSharedService);
        this.domain = cmEscalationDomain;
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