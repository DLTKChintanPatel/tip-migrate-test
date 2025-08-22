// LINT_TAG E16412611EF5A80FA1C8F6C87B3D2F9C849ACB810DA669242CCE0786D371FE1E
'use strict';

import { Component, OnDestroy, OnInit, Inject, ViewChild, AfterViewInit } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { RepairListService } from './repairList.service';
import {RepairDomain, RepairDomainEventTypes} from '../repair.domain';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { GRID_CONTAINERS_GENERIC_NAMES } from '../../../../components/common/enums-angular';
import { GenericCodeMaintenanceUtils } from '../../genericCodeMaintenance/genericCodeMaintenance.utils';
import { CodeMaintenanceGridInfo } from '../../genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceListComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import BaseComponentController from '../../../baseComponent.controller';
import { GtRepairCdResponseDTO } from 'src/sm_client/app/common/dataservice/dto/gtRepairCdResponseDTO.model';
import { GenericCodeMaintenanceComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipCodeMaintenanceModule } from '../../tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceListModule } from '../../tipCodeMaintenanceList/tipCodeMaintenanceList.module';

@Component({
	selector: 'repair-list',
	templateUrl: './repairList.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceListComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceListModule
    ]
  })
export class RepairList extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    repairListService: RepairListService;
    domain: RepairDomain;
    angularDataService: AngularDataService;
    vari: any[];
    gridInfo: CodeMaintenanceGridInfo<GtRepairCdResponseDTO> = {};
    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;

    constructor(repairListService: RepairListService, angularDataService: AngularDataService,
        repairDomain: RepairDomain, 
        navigationService : NavigationService, tipSharedService: TipSharedService) {
        super("repairList", angularDataService, navigationService, repairDomain, tipSharedService);

        this.repairListService = repairListService;

        // Add your grid container and generic name.
        this.gridInfo.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.REPAIR_GRID_CONTAINER;
        this.gridInfo.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.REPAIR_GRID_GENERIC_NAME;

        this.domain = repairDomain;
        this.angularDataService = angularDataService;

        this.vari = this.angularDataService.languageObject;
    }
    
    ngOnInit(): void {
        super.onInit();
    }
    
    ngAfterViewInit() {
        // This prepares and return all necessary info needed for the code maintenance grid, check the method for parameters and return infos.
        this.gridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<GtRepairCdResponseDTO, RepairDomainEventTypes>(this.gridInfo, this.angularDataService, this.domain,
            this.codeMaintenanceListComponent.changeSelectedRow.bind(this.codeMaintenanceListComponent), 
            this.repairListService.getListGridColumns(this.vari[0]), 
            this.codeMaintenanceListComponent.navToTab.bind(this.codeMaintenanceListComponent));
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}
