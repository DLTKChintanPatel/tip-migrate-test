'use strict';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import {UIRouter} from '@uirouter/angular';
import {GtEscalationDomain} from './gtEscalation.domain';
import { GtEscalationService } from './gtEscalation.service';
import { TipSharedService } from '../../../sharedTools/tipSharedService.service';
import { AngularDataService } from '../../../common/dataservice/angularDataService.service';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import { GenericCodeMaintenanceHeaderButtonRowComponent } from '../genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component';
import BaseComponentController from '../../baseComponent.controller';

@Component({
	selector: 'gt-escalation',
    templateUrl: './gtEscalation.html',
    standalone: false
})
export class GtEscalation extends BaseComponentController implements OnInit, OnDestroy{
    angularDataService: AngularDataService;
    vari: any[];
    domain: GtEscalationDomain;
	@ViewChild(GenericCodeMaintenanceHeaderButtonRowComponent) headerButtonRowComponent: GenericCodeMaintenanceHeaderButtonRowComponent;

    constructor( angularDataService: AngularDataService, gtEscalationDomain: GtEscalationDomain,
        uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super("gtEscalation", angularDataService, uiRouter, gtEscalationDomain, tipSharedService);
        this.domain = gtEscalationDomain;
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