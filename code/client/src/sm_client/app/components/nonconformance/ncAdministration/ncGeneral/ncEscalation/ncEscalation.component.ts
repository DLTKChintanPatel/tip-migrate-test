'use strict';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import {UIRouter} from '@uirouter/angular';
import {NcEscalationDomain} from './ncEscalation.domain';
import { NcEscalationService } from './ncEscalation.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import DataService from 'src/sm_client/app/common/dataservice/dataService';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { GenericCodeMaintenanceHeaderButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component';
import BaseComponentController from 'src/sm_client/app/components/baseComponent.controller';

@Component({
	selector: 'disposition-code',
    templateUrl: './ncEscalation.html'
  })
export class NcEscalation extends BaseComponentController implements OnInit, OnDestroy{
    dataService: DataService;
    vari: any[];
    domain: NcEscalationDomain;
    uiRouter: UIRouter;
	@ViewChild(GenericCodeMaintenanceHeaderButtonRowComponent) headerButtonRowComponent: GenericCodeMaintenanceHeaderButtonRowComponent;

    constructor(private ncEscalationService: NcEscalationService, dataService: DataService,
        ncEscalationDomain: NcEscalationDomain, private messageDialogBoxService: MessageDialogBoxService,
        uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super("ncEscalation", dataService, uiRouter, ncEscalationDomain, tipSharedService);
        this.domain = ncEscalationDomain;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.uiRouter = uiRouter;
    }

    ngOnInit(): void {
        super.onInit();
        this.domain.onBusinessUnitUpdated(this.userData);
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}