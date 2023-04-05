// LINT_TAG 1B6D4FABD525FDD847D2564C228297CB21D298A2B0D16345F977231F75F1989A
'use strict';
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import DataService from '../../../common/dataservice/dataService';

import {UIRouter} from '@uirouter/angular';
import {ApqEscalationService} from './apqEscalation.service';
import {ApqEscalationDomain} from './apqEscalation.domain';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import BaseComponentController from '../../baseComponent.controller';
import { GenericCodeMaintenanceHeaderButtonRowComponent } from '../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component';
import { CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX } from '../../common/enums-angular';

@Component({
	selector: 'apq-escalation',
    templateUrl: './apqEscalation.html'
  })
export class ApqEscalation extends BaseComponentController implements OnInit, OnDestroy{
    apqEscalationService: ApqEscalationService;
    dataService: DataService;
    vari: any[];
    domain: ApqEscalationDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
	@ViewChild(GenericCodeMaintenanceHeaderButtonRowComponent) headerButtonRowComponent: GenericCodeMaintenanceHeaderButtonRowComponent;

    constructor(apqEscalationService: ApqEscalationService, dataService: DataService,
        apqEscalationDomain: ApqEscalationDomain, messageDialogBoxService: MessageDialogBoxService,
        uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super("apqEscalation", dataService, uiRouter, apqEscalationDomain, tipSharedService);

        this.domain = apqEscalationDomain;
        this.dataService = dataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.apqEscalationService = apqEscalationService;
        this.vari = this.dataService.returnLanguage();
        this.uiRouter = uiRouter;

        
        this.subscribeToEventQueueService(this.tipSharedService.appDomain, 'UPDATE_LANG', () => {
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
