// LINT_TAG 1B6D4FABD525FDD847D2564C228297CB21D298A2B0D16345F977231F75F1989A
'use strict';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import DataService from '../../../common/dataservice/dataService';

import {UIRouter} from '@uirouter/angular';
import {ClauseToCommonCritService} from './clauseToCommonCrit.service';
import {ClauseToCommonCritDomain} from './clauseToCommonCrit.domain';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import BaseComponentController from '../../baseComponent.controller';
import { GenericCodeMaintenanceHeaderButtonRowComponent } from '../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component';
import { CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX } from '../../common/enums-angular';

@Component({
	selector: 'clause-to-common-crit',
    templateUrl: './clauseToCommonCrit.html'
  })
export class ClauseToCommonCrit extends BaseComponentController implements OnInit, OnDestroy{
    clauseToCommonCritService: ClauseToCommonCritService;
    dataService: DataService;
    vari: any[];
    domain: ClauseToCommonCritDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
	@ViewChild(GenericCodeMaintenanceHeaderButtonRowComponent) headerButtonRowComponent: GenericCodeMaintenanceHeaderButtonRowComponent;

    constructor(clauseToCommonCritService: ClauseToCommonCritService, dataService: DataService,
        clauseToCommonCritDomain: ClauseToCommonCritDomain, messageDialogBoxService: MessageDialogBoxService,
        uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super("clauseToCommonCrit", dataService, uiRouter, clauseToCommonCritDomain, tipSharedService);

        this.domain = clauseToCommonCritDomain;
        this.dataService = dataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.clauseToCommonCritService = clauseToCommonCritService;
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
