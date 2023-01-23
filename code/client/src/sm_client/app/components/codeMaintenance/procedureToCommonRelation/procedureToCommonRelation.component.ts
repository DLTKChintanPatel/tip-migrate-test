// LINT_TAG 1B6D4FABD525FDD847D2564C228297CB21D298A2B0D16345F977231F75F1989A
'use strict';
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import DataService from '../../../common/dataservice/dataService';

import {UIRouter} from '@uirouter/angular';
import {ProcedureToCommonRelationService} from './procedureToCommonRelation.service';
import {ProcedureToCommonRelationDomain} from './procedureToCommonRelation.domain';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import BaseComponentController from '../../baseComponent.controller';
import { GenericCodeMaintenanceHeaderButtonRowComponent } from '../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component';
import { CODE_MAINTENANCE_TABS, DOMAIN_EVENT_TYPES, MESSAGE_DIALOG_BOX } from '../../common/enums-angular';
import { ProcedureToCommonRelationCommonController } from './procedureToCommonRelationCommon.controller';

@Component({
	selector: 'procedure-to-common-relation',
    templateUrl: './procedureToCommonRelation.html'
  })
export class ProcedureToCommonRelation extends ProcedureToCommonRelationCommonController implements OnInit, OnDestroy{
    procedureToCommonRelationService: ProcedureToCommonRelationService;
    dataService: DataService;
    vari: any[];
    domain: ProcedureToCommonRelationDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
	@ViewChild(GenericCodeMaintenanceHeaderButtonRowComponent) headerButtonRowComponent: GenericCodeMaintenanceHeaderButtonRowComponent;

    constructor(procedureToCommonRelationService: ProcedureToCommonRelationService, dataService: DataService,
        procedureToCommonRelationDomain: ProcedureToCommonRelationDomain,
        uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super("procedureToCommonRelation", procedureToCommonRelationService, dataService, uiRouter, procedureToCommonRelationDomain, tipSharedService);

        this.domain = procedureToCommonRelationDomain;
        this.dataService = dataService;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.procedureToCommonRelationService = procedureToCommonRelationService;
        this.vari = this.dataService.returnLanguage();
        this.uiRouter = uiRouter;
    }

    ngOnInit(): void {
        super.onInit();
        this.domain.onBusinessUnitUpdated(this.userData);
        this.setAccess();
        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.RECORD_CHANGED, () => {
            this.getProcedureCodeRelData(this.domain.currentSelectedRecord);
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}
