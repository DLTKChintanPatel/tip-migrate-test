// LINT_TAG E16412611EF5A80FA1C8F6C87B3D2F9C849ACB810DA669242CCE0786D371FE1E
'use strict';

import { Component, OnDestroy, OnInit, Inject, ViewChild, AfterViewInit } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { PotentialAreasOfImpactListService } from './potentialAreasOfImpactList.service';
import {PotentialAreasOfImpactDomain, PotentialAreasOfImpactDomainEventTypes} from '../potentialAreasOfImpact.domain';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { GRID_CONTAINERS_GENERIC_NAMES } from '../../../../components/common/enums-angular';
import { GenericCodeMaintenanceUtils } from '../../genericCodeMaintenance/genericCodeMaintenance.utils';
import { CodeMaintenanceGridInfo } from '../../genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceListComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import BaseComponentController from '../../../baseComponent.controller';
import {RskPotAreaOfImpact} from "src/sm_client/app/common/dataservice/domain/rskPotAreaOfImpact.model";
import { GenericCodeMaintenanceComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipCodeMaintenanceModule } from '../../tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceListModule } from '../../tipCodeMaintenanceList/tipCodeMaintenanceList.module';

@Component({
	selector: 'potential-areas-of-impact-list',
	templateUrl: './potentialAreasOfImpactList.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceListComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceListModule
    ]
  })
export class PotentialAreasOfImpactList extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    potentialAreasOfImpactListService: PotentialAreasOfImpactListService;
    domain: PotentialAreasOfImpactDomain;
    angularDataService: AngularDataService;
    vari: any[];
    gridInfo: CodeMaintenanceGridInfo<RskPotAreaOfImpact> = {};
    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;

    constructor(potentialAreasOfImpactListService: PotentialAreasOfImpactListService, angularDataService: AngularDataService,
        potentialAreasOfImpactDomain: PotentialAreasOfImpactDomain, 
        navigationService : NavigationService, tipSharedService: TipSharedService) {
        super("potentialAreasOfImpactList", angularDataService, navigationService, potentialAreasOfImpactDomain, tipSharedService);

        this.potentialAreasOfImpactListService = potentialAreasOfImpactListService;

        this.gridInfo.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.POTENTIAL_AREAS_OF_IMPACT_GRID_CONTAINER;
        this.gridInfo.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.POTENTIAL_AREAS_OF_IMPACT_GRID_GENERIC_NAME;

        this.domain = potentialAreasOfImpactDomain;
        this.angularDataService = angularDataService;

        this.vari = this.angularDataService.languageObject;
    }
    
    ngOnInit(): void {
        super.onInit();
    }
    
    ngAfterViewInit() {
        this.gridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<RskPotAreaOfImpact, PotentialAreasOfImpactDomainEventTypes>(this.gridInfo, this.angularDataService, this.domain,
            this.codeMaintenanceListComponent.changeSelectedRow.bind(this.codeMaintenanceListComponent), 
            this.potentialAreasOfImpactListService.getListGridColumns(this.vari[0]), 
            this.codeMaintenanceListComponent.navToTab.bind(this.codeMaintenanceListComponent));
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}
