// LINT_TAG 1B6D4FABD525FDD847D2564C228297CB21D298A2B0D16345F977231F75F1989A
'use strict';
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import DataService from '../../common/dataservice/dataService';

import {UIRouter} from '@uirouter/angular';
import {CaVoidService} from './caVoid.service';
import {CaVoidDomain} from './caVoid.domain';
import MessageDialogBoxService from '../messageDialogBox/messageDialogBox.service';
import BaseComponentController from '../baseComponent.controller';
import { GenericCodeMaintenanceHeaderButtonRowComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component';
import { CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX } from '../common/enums-angular';

@Component({
	selector: 'ca-void',
    templateUrl: './caVoid.html'
  })
export class CaVoid extends BaseComponentController implements OnInit, OnDestroy{
    caVoidService: CaVoidService;
    dataService: DataService;
    vari: any[];
    domain: CaVoidDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
	@ViewChild(GenericCodeMaintenanceHeaderButtonRowComponent) headerButtonRowComponent: GenericCodeMaintenanceHeaderButtonRowComponent;

    constructor(caVoidService: CaVoidService, dataService: DataService,
        caVoidDomain: CaVoidDomain, messageDialogBoxService: MessageDialogBoxService,
        uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super("caVoid", dataService, uiRouter, caVoidDomain, tipSharedService);

        this.domain = caVoidDomain;
        this.dataService = dataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.caVoidService = caVoidService;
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
