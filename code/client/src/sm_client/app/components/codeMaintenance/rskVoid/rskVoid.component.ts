// LINT_TAG 1B6D4FABD525FDD847D2564C228297CB21D298A2B0D16345F977231F75F1989A
'use strict';
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import DataService from '../../../common/dataservice/dataService';

import {UIRouter} from '@uirouter/angular';
import {RskVoidService} from './rskVoid.service';
import {RskVoidDomain} from './rskVoid.domain';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import BaseComponentController from '../../baseComponent.controller';
import { GenericCodeMaintenanceHeaderButtonRowComponent } from '../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component';
import { CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX } from '../../common/enums-angular';

@Component({
	selector: 'rsk-void',
    templateUrl: './rskVoid.html'
  })
export class RskVoid extends BaseComponentController implements OnInit, OnDestroy{
    rskVoidService: RskVoidService;
    dataService: DataService;
    vari: any[];
    domain: RskVoidDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
	@ViewChild(GenericCodeMaintenanceHeaderButtonRowComponent) headerButtonRowComponent: GenericCodeMaintenanceHeaderButtonRowComponent;

    constructor(rskVoidService: RskVoidService, dataService: DataService,
        rskVoidDomain: RskVoidDomain, messageDialogBoxService: MessageDialogBoxService,
        uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super("rskVoid", dataService, uiRouter, rskVoidDomain, tipSharedService);

        this.domain = rskVoidDomain;
        this.dataService = dataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.rskVoidService = rskVoidService;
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
