// LINT_TAG E16412611EF5A80FA1C8F6C87B3D2F9C849ACB810DA669242CCE0786D371FE1E
'use strict';

import { Component, OnDestroy, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { RiMaintainLocByInspectionListService } from './riMaintainLocByInspectionList.service';
import {RiMaintainLocByInspectionDomain, RiMaintainLocByInspectionDomainEventTypes} from '../riMaintainLocByInspection.domain';
// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../services/navigation.service';

import { GRID_CONTAINERS_GENERIC_NAMES } from '../../../../../components/common/enums-angular';
import { GenericCodeMaintenanceUtils } from 'src/sm_client/app/components/codeMaintenance/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils';
import { CodeMaintenanceGridInfo } from 'src/sm_client/app/components/codeMaintenance/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceListComponent } from 'src/sm_client/app/components/codeMaintenance/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import BaseComponentController from '../../../../baseComponent.controller';
import { RiMaintainLocByInspDTO } from 'src/sm_client/app/common/dataservice/dto/RiMaintainLocByInspDTO.model';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipCodeMaintenanceModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceListModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenanceList/tipCodeMaintenanceList.module';

@Component({
	selector: 'ri-maintain-loc-by-inspection-list',
	templateUrl: './riMaintainLocByInspectionList.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceListComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceListModule
    ]
  })
export class RiMaintainLocByInspectionList extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    riMaintainLocByInspectionListService: RiMaintainLocByInspectionListService;
    domain: RiMaintainLocByInspectionDomain;
    angularDataService: AngularDataService;
    vari: any[];
    gridInfo: CodeMaintenanceGridInfo<RiMaintainLocByInspDTO> = {};
    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;

    constructor(riMaintainLocByInspectionListService: RiMaintainLocByInspectionListService, angularDataService: AngularDataService,
        riMaintainLocByInspectionDomain: RiMaintainLocByInspectionDomain, 
        navigationService : NavigationService, tipSharedService: TipSharedService) {
        super("riMaintainLocByInspectionList", angularDataService, navigationService, riMaintainLocByInspectionDomain, tipSharedService);

        this.riMaintainLocByInspectionListService = riMaintainLocByInspectionListService;

        this.gridInfo.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.RI_MAINTAIN_LOC_BY_INSPECTION_GRID_CONTAINER;
        this.gridInfo.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.RI_MAINTAIN_LOC_BY_INSPECTION_GRID_GENERIC_NAME;

        this.domain = riMaintainLocByInspectionDomain;
        this.angularDataService = angularDataService;

        this.vari = this.angularDataService.languageObject;
    }
    
    ngOnInit(): void {
        super.onInit();
    }
    
    ngAfterViewInit() {
        this.gridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<RiMaintainLocByInspDTO, RiMaintainLocByInspectionDomainEventTypes>(this.gridInfo, this.angularDataService, this.domain,
            this.codeMaintenanceListComponent.changeSelectedRow.bind(this.codeMaintenanceListComponent), 
            this.riMaintainLocByInspectionListService.getListGridColumns(this.vari[0]), 
            this.codeMaintenanceListComponent.navToTab.bind(this.codeMaintenanceListComponent));
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}
