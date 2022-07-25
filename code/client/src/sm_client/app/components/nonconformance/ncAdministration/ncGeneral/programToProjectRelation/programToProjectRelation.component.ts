// LINT_TAG 1B6D4FABD525FDD847D2564C228297CB21D298A2B0D16345F977231F75F1989A
'use strict';
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import DataService from '../../../../../common/dataservice/dataService';

import {UIRouter} from '@uirouter/angular';
import {ProgramToProjectRelationService} from './programToProjectRelation.service';
import {ProgramToProjectRelationDomain} from './programToProjectRelation.domain';
import MessageDialogBoxService from '../../../../messageDialogBox/messageDialogBox.service';
import BaseComponentController from '../../../../baseComponent.controller';
import { GenericCodeMaintenanceHeaderButtonRowComponent } from '../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component';


@Component({
	selector: 'program-to-project-relation',
    templateUrl: './programToProjectRelation.html'
  })
export class ProgramToProjectRelation extends BaseComponentController implements OnInit, OnDestroy{
    programToProjectRelationService: ProgramToProjectRelationService;
    dataService: DataService;
    vari: any[];
    domain: ProgramToProjectRelationDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
	@ViewChild(GenericCodeMaintenanceHeaderButtonRowComponent) headerButtonRowComponent: GenericCodeMaintenanceHeaderButtonRowComponent;

    constructor(programToProjectRelationService: ProgramToProjectRelationService, dataService: DataService,
        programToProjectRelationDomain: ProgramToProjectRelationDomain, messageDialogBoxService: MessageDialogBoxService,
        uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super("programToProjectRelation", dataService, uiRouter, programToProjectRelationDomain, tipSharedService);

        this.domain = programToProjectRelationDomain;
        this.dataService = dataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.programToProjectRelationService = programToProjectRelationService;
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
