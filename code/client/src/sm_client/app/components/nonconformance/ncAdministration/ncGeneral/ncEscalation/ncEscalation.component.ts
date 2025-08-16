'use strict';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import {UIRouter} from '@uirouter/angular';
import {NcEscalationDomain} from './ncEscalation.domain';
import { NcEscalationService } from './ncEscalation.service';
import { TipSharedService } from '../../../../../sharedTools/tipSharedService.service';
import { AngularDataService } from '../../../../../common/dataservice/angularDataService.service';
import MessageDialogBoxService from '../../../../messageDialogBox/messageDialogBox.service';
import { GenericCodeMaintenanceHeaderButtonRowComponent } from '../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component';
import BaseComponentController from '../../../../baseComponent.controller';

@Component({
	selector: 'nc-escalation',
    templateUrl: './ncEscalation.html',
    standalone: false
})
export class NcEscalation extends BaseComponentController implements OnInit, OnDestroy{
    angularDataService: AngularDataService;
    vari: any[];
    domain: NcEscalationDomain;
	@ViewChild(GenericCodeMaintenanceHeaderButtonRowComponent) headerButtonRowComponent: GenericCodeMaintenanceHeaderButtonRowComponent;

    constructor(private ncEscalationService: NcEscalationService, angularDataService: AngularDataService,
        ncEscalationDomain: NcEscalationDomain, private messageDialogBoxService: MessageDialogBoxService,
        uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super("ncEscalation", angularDataService, uiRouter, ncEscalationDomain, tipSharedService);
        this.domain = ncEscalationDomain;
        this.angularDataService = angularDataService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.vari = this.angularDataService.returnLanguage();
    }

    ngOnInit(): void {
        super.onInit();
        this.domain.onBusinessUnitUpdated(this.userData);
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}