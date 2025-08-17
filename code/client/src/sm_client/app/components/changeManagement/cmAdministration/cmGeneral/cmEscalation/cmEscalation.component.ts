'use strict';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import {UIRouter} from '@uirouter/angular';
import {CmEscalationDomain} from './cmEscalation.domain';
import { CmEscalationService } from './cmEscalation.service';
import { TipSharedService } from '../../../../../sharedTools/tipSharedService.service';
import { AngularDataService } from '../../../../../common/dataservice/angularDataService.service';
import MessageDialogBoxService from '../../../../messageDialogBox/messageDialogBox.service';
import { GenericCodeMaintenanceHeaderButtonRowComponent } from '../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component';
import BaseComponentController from '../../../../baseComponent.controller';

@Component({
	selector: 'cm-escalation',
    templateUrl: './cmEscalation.html',
    standalone: false
})
export class CmEscalation extends BaseComponentController implements OnInit, OnDestroy{
    angularDataService: AngularDataService;
    vari: any[];
    domain: CmEscalationDomain;
	@ViewChild(GenericCodeMaintenanceHeaderButtonRowComponent) headerButtonRowComponent: GenericCodeMaintenanceHeaderButtonRowComponent;

    constructor(private cmEscalationService: CmEscalationService, angularDataService: AngularDataService,
        cmEscalationDomain: CmEscalationDomain, private messageDialogBoxService: MessageDialogBoxService,
        uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super("cmEscalation", angularDataService, uiRouter, cmEscalationDomain, tipSharedService);
        this.domain = cmEscalationDomain;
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