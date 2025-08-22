// LINT_TAG 1B6D4FABD525FDD847D2564C228297CB21D298A2B0D16345F977231F75F1989A
'use strict';
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import {ProjectToPlanApprovalRelationService} from './projectToPlanApprovalRelation.service';
import {ProjectToPlanApprovalRelationDomain} from './projectToPlanApprovalRelation.domain';
import MessageDialogBoxService from "../../../messageDialogBox/messageDialogBox.service";
import BaseComponentController from "../../../baseComponent.controller";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import {GenericCodeMaintenanceHeaderButtonRowComponent} from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component";
import { GenericCodeMaintenanceComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { GenericCodeMaintenanceTabsComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.component';
import { TipCodeMaintenanceModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceTabsModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenanceTabs/tipCodeMaintenanceTabs.module';
import { TipCodeMaintenanceHeaderButtonRowModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenanceHeaderButtonRow/tipCodeMaintenanceHeaderButtonRow.module';

@Component({
	selector: 'project-to-plan-approval-relation',
    templateUrl: './projectToPlanApprovalRelation.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceHeaderButtonRowComponent,
        GenericCodeMaintenanceTabsComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceTabsModule,
        TipCodeMaintenanceHeaderButtonRowModule
    ]
  })
export class ProjectToPlanApprovalRelation extends BaseComponentController implements OnInit, OnDestroy{
    projectToPlanApprovalRelationService: ProjectToPlanApprovalRelationService;
    vari: any[];
    domain: ProjectToPlanApprovalRelationDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
	@ViewChild(GenericCodeMaintenanceHeaderButtonRowComponent) headerButtonRowComponent: GenericCodeMaintenanceHeaderButtonRowComponent;

    constructor(projectToPlanApprovalRelationService: ProjectToPlanApprovalRelationService, angularDataService: AngularDataService,
        projectToPlanApprovalRelationDomain: ProjectToPlanApprovalRelationDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService, tipSharedService: TipSharedService) {
        super("projectToPlanApprovalRelation", angularDataService, navigationService, projectToPlanApprovalRelationDomain, tipSharedService);

        this.domain = projectToPlanApprovalRelationDomain;
        this.angularDataService = tipSharedService.angularDataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.projectToPlanApprovalRelationService = projectToPlanApprovalRelationService;
        this.vari = this.angularDataService.returnLanguage();
        this.navigationService = navigationService;
    }

    ngOnInit(): void {
        super.onInit();
        this.domain.onBusinessUnitUpdated(this.userData);
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

}
