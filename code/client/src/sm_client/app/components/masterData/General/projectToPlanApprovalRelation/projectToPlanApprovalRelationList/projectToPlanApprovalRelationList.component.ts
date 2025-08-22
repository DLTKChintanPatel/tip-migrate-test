// LINT_TAG E16412611EF5A80FA1C8F6C87B3D2F9C849ACB810DA669242CCE0786D371FE1E
'use strict';

import { Component, OnDestroy, OnInit, Inject, ViewChild, AfterViewInit } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { ProjectToPlanApprovalRelationListService } from './projectToPlanApprovalRelationList.service';
import {ProjectToPlanApprovalRelationDomain, ProjectToPlanApprovalRelationDomainEventTypes} from '../projectToPlanApprovalRelation.domain';
import { NavigationService } from '../../../../../services/navigation.service';
import {GenericCodeMaintenanceListComponent} from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component";
import BaseComponentController from "../../../../baseComponent.controller";
import {GenericCodeMaintenanceUtils} from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils";
import {CodeMaintenanceGridInfo} from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types";
import {GRID_CONTAINERS_GENERIC_NAMES} from "src/sm_client/app/components/common/enums-angular";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { GProject } from 'src/sm_client/app/common/dataservice/domain/gProject.model';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipCodeMaintenanceModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceListModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenanceList/tipCodeMaintenanceList.module';

@Component({
	selector: 'project-to-plan-approval-relation-list',
	templateUrl: './projectToPlanApprovalRelationList.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceListComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceListModule
    ]
  })
export class ProjectToPlanApprovalRelationList extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    projectToPlanApprovalRelationListService: ProjectToPlanApprovalRelationListService;
    domain: ProjectToPlanApprovalRelationDomain;
    vari: any[];
    gridInfo: CodeMaintenanceGridInfo<GProject> = {};
    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;

    constructor(projectToPlanApprovalRelationListService: ProjectToPlanApprovalRelationListService, angularDataService: AngularDataService,
        projectToPlanApprovalRelationDomain: ProjectToPlanApprovalRelationDomain,
        navigationService: NavigationService, tipSharedService: TipSharedService) {
        super("projectToPlanApprovalRelationList", angularDataService, navigationService, projectToPlanApprovalRelationDomain, tipSharedService);

        this.projectToPlanApprovalRelationListService = projectToPlanApprovalRelationListService;

        // Add your grid container and generic name.
        this.gridInfo.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.PROJECT_TO_PLAN_APPROVAL_RELATION_GRID_CONTAINER;
        this.gridInfo.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.PROJECT_TO_PLAN_APPROVAL_RELATION_GRID_GENERIC_NAME;

        this.domain = projectToPlanApprovalRelationDomain;
        this.angularDataService = tipSharedService.angularDataService;

        this.vari = this.angularDataService.languageObject;
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngAfterViewInit() {
        // This prepares and return all necessary info needed for the code maintenance grid, check the method for parameters and return infos.
        this.gridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<GProject, ProjectToPlanApprovalRelationDomainEventTypes>(this.gridInfo, this.angularDataService, this.domain,
            this.codeMaintenanceListComponent.changeSelectedRow.bind(this.codeMaintenanceListComponent),
            this.projectToPlanApprovalRelationListService.getListGridColumns(this.vari[0]),
            this.codeMaintenanceListComponent.navToTab.bind(this.codeMaintenanceListComponent));
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}
