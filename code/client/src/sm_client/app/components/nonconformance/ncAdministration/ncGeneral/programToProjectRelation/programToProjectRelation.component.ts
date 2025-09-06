'use strict';
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

import { NavigationService } from '../../../../../services/navigation.service';
import { Router } from '@angular/router';import {ProgramToProjectRelationService} from './programToProjectRelation.service';
import {ProgramToProjectRelationDomain} from './programToProjectRelation.domain';
import MessageDialogBoxService from '../../../../messageDialogBox/messageDialogBox.service';
import BaseComponentController from '../../../../baseComponent.controller';
import { GenericCodeMaintenanceHeaderButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { GenericCodeMaintenanceTabsComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.component';
@Component({
	selector: 'program-to-project-relation',
    templateUrl: './programToProjectRelation.html',
    standalone: true,
    imports: [
    GenericCodeMaintenanceComponent,
    GenericCodeMaintenanceHeaderButtonRowComponent,
    GenericCodeMaintenanceTabsComponent
  ],
    
  })
export class ProgramToProjectRelation extends BaseComponentController implements OnInit, OnDestroy{
    programToProjectRelationService: ProgramToProjectRelationService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: ProgramToProjectRelationDomain;
    navigationService: NavigationService;
	@ViewChild(GenericCodeMaintenanceHeaderButtonRowComponent) headerButtonRowComponent: GenericCodeMaintenanceHeaderButtonRowComponent;

    constructor(programToProjectRelationService: ProgramToProjectRelationService, angularDataService: AngularDataService,
        programToProjectRelationDomain: ProgramToProjectRelationDomain,
        navigationService: NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("programToProjectRelation", angularDataService, navigationService, programToProjectRelationDomain, tipSharedService, router);

        this.domain = programToProjectRelationDomain;
        this.angularDataService = angularDataService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.programToProjectRelationService = programToProjectRelationService;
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
