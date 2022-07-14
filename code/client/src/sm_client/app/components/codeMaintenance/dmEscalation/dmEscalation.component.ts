// LINT_TAG 1B6D4FABD525FDD847D2564C228297CB21D298A2B0D16345F977231F75F1989A
'use strict';
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import DataService from '../../../common/dataservice/dataService';

import {UIRouter} from '@uirouter/angular';
import {DmEscalationService} from './dmEscalation.service';
import {DmEscalationDomain} from './dmEscalation.domain';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import BaseComponentController from '../../baseComponent.controller';
import { GenericCodeMaintenanceHeaderButtonRowComponent } from '../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component';
import { CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX } from '../../common/enums-angular';

@Component({
	selector: 'dm-escalation',
    templateUrl: './dmEscalation.html'
  })
export class DmEscalation extends BaseComponentController implements OnInit, OnDestroy{
    dmEscalationService: DmEscalationService;
    dataService: DataService;
    vari: any[];
    domain: DmEscalationDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
	@ViewChild(GenericCodeMaintenanceHeaderButtonRowComponent) headerButtonRowComponent: GenericCodeMaintenanceHeaderButtonRowComponent;

    constructor(dmEscalationService: DmEscalationService, dataService: DataService,
        dmEscalationDomain: DmEscalationDomain, messageDialogBoxService: MessageDialogBoxService,
        uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super("dmEscalation", dataService, uiRouter, dmEscalationDomain, tipSharedService);

        this.domain = dmEscalationDomain;
        this.dataService = dataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.dmEscalationService = dmEscalationService;
        this.vari = this.dataService.returnLanguage();
        this.uiRouter = uiRouter;

        this.tipSharedService.rootScope.$on('UPDATE_LANG', () => {
            this.vari = this.dataService.returnLanguage();
        });
    }

    ngOnInit(): void {
        super.onInit();
        this.domain.onBusinessUnitUpdated(this.userData);
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
 
}
