// LINT_TAG 1B6D4FABD525FDD847D2564C228297CB21D298A2B0D16345F977231F75F1989A
'use strict';
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import DataService from '../../common/dataservice/dataService';

import {UIRouter} from '@uirouter/angular';
import {ProcessToCommonRelationService} from './processToCommonRelation.service';
import {ProcessToCommonRelationDomain} from './processToCommonRelation.domain';
import MessageDialogBoxService from '../messageDialogBox/messageDialogBox.service';
import BaseComponentController from '../baseComponent.controller';
import { GenericCodeMaintenanceHeaderButtonRowComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component';

@Component({
	selector: 'process-to-common-relation',
    templateUrl: './processToCommonRelation.html'
  })
export class ProcessToCommonRelation extends BaseComponentController implements OnInit, OnDestroy{
    processToCommonRelationService: ProcessToCommonRelationService;
    dataService: DataService;
    vari: any[];
    domain: ProcessToCommonRelationDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
	@ViewChild(GenericCodeMaintenanceHeaderButtonRowComponent) headerButtonRowComponent: GenericCodeMaintenanceHeaderButtonRowComponent;

    constructor(processToCommonRelationService: ProcessToCommonRelationService,
        processToCommonRelationDomain: ProcessToCommonRelationDomain, messageDialogBoxService: MessageDialogBoxService,
        uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super("processToCommonRelation", tipSharedService.dataService, uiRouter, processToCommonRelationDomain, tipSharedService);

        this.domain = processToCommonRelationDomain;
        this.dataService = tipSharedService.dataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.processToCommonRelationService = processToCommonRelationService;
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
