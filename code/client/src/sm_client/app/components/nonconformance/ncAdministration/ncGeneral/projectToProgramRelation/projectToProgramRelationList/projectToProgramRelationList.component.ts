// LINT_TAG E16412611EF5A80FA1C8F6C87B3D2F9C849ACB810DA669242CCE0786D371FE1E
'use strict';

import { Component, OnDestroy, OnInit, Inject, ViewChild, AfterViewInit } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { ProjectToProgramRelationListService } from './projectToProgramRelationList.service';
import {ProjectToProgramRelationDomain, ProjectToProgramRelationDomainEventTypes} from '../projectToProgramRelation.domain';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import {GenericCodeMaintenanceListComponent} from "../../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component";
import BaseComponentController from "../../../../../baseComponent.controller";
import {GenericCodeMaintenanceUtils} from "../../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils";
import {CodeMaintenanceGridInfo} from "../../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types";
import {TempEmptyModel} from "../../../../../../common/dataservice/domain/tempEmptyModel.model";
import {GRID_CONTAINERS_GENERIC_NAMES} from "../../../../../common/enums-angular";
import { AngularDataService } from "../../../../../../common/dataservice/angularDataService.service";
import { ProjectToProgramRelationCommonController } from '../projectToProgramRelationCommon.controller';
import { ProjectToProgramRelationService } from '../projectToProgramRelation.service';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { NcGeneralProjectDataDTO } from 'src/sm_client/app/common/dataservice/dto/ncGeneralProjectDataDTO.model';
import { GenericCodeMaintenanceComponent } from '../../../../codeMaintenance/codeMaintenance/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipCodeMaintenanceModule } from '../../../../../codeMaintenance/tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceListModule } from '../../../../../codeMaintenance/tipCodeMaintenanceList/tipCodeMaintenanceList.module';

@Component({
	selector: 'project-to-program-relation-list',
	templateUrl: './projectToProgramRelationList.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceListComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceListModule
    ],
    
  })
export class ProjectToProgramRelationList extends ProjectToProgramRelationCommonController implements OnInit, OnDestroy, AfterViewInit {
    projectToProgramRelationListService: ProjectToProgramRelationListService;
    domain: ProjectToProgramRelationDomain;
    angularDataService: AngularDataService;
    vari: any[];
    gridInfo: CodeMaintenanceGridInfo<NcGeneralProjectDataDTO> = {};
    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;

    constructor(projectToProgramRelationListService: ProjectToProgramRelationListService, angularDataService: AngularDataService,
        projectToProgramRelationDomain: ProjectToProgramRelationDomain, projectToProgramRelationService : ProjectToProgramRelationService,
        navigationService: NavigationService, tipSharedService: TipSharedService, messageDialogBoxService: MessageDialogBoxService) {
        super("projectToProgramRelationList", projectToProgramRelationService, angularDataService, messageDialogBoxService, navigationService, projectToProgramRelationDomain, tipSharedService);

        this.projectToProgramRelationListService = projectToProgramRelationListService;

        this.gridInfo.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.PROJECT_TO_PROGRAM_RELATION_GRID_CONTAINER;
        this.gridInfo.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.PROJECT_TO_PROGRAM_RELATION_GRID_GENERIC_NAME;

        this.domain = projectToProgramRelationDomain;
        this.angularDataService = angularDataService;

        this.vari = this.angularDataService.languageObject;
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngAfterViewInit() {
        this.gridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<NcGeneralProjectDataDTO, ProjectToProgramRelationDomainEventTypes>(this.gridInfo, this.angularDataService, this.domain,
            this.codeMaintenanceListComponent.changeSelectedRow.bind(this.codeMaintenanceListComponent),
            this.projectToProgramRelationListService.getListGridColumns(this.vari[0]),
            this.codeMaintenanceListComponent.navToTab.bind(this.codeMaintenanceListComponent));
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}
