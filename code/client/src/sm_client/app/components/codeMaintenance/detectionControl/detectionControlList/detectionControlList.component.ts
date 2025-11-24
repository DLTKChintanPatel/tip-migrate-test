'use strict';

import { Component, OnDestroy, OnInit, Inject, ViewChild, AfterViewInit } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { DetectionControlListService } from './detectionControlList.service';
import {DetectionControlDomain, DetectionControlDomainEventTypes} from '../detectionControl.domain';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { GRID_CONTAINERS_GENERIC_NAMES } from '../../../../components/common/enums-angular';
import { GenericCodeMaintenanceUtils } from '../../genericCodeMaintenance/genericCodeMaintenance.utils';
import { CodeMaintenanceGridInfo } from '../../genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceListComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import BaseComponentController from '../../../baseComponent.controller';
import { FmeDetectionControl } from 'src/sm_client/app/common/dataservice/domain/fmeDetectionControl.model';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
@Component({
	selector: 'detection-control-list',
	templateUrl: './detectionControlList.html',
    standalone: true,
    imports: [CommonModule, GenericCodeMaintenanceComponent, GenericCodeMaintenanceListComponent]
  })
export class DetectionControlList extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    detectionControlListService: DetectionControlListService;
    domain: DetectionControlDomain;
    angularDataService: AngularDataService;
    vari: any[];
    gridInfo: CodeMaintenanceGridInfo<FmeDetectionControl> = {};
    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;

    constructor(detectionControlListService: DetectionControlListService, angularDataService: AngularDataService,
        detectionControlDomain: DetectionControlDomain, 
        navigationService: NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("detectionControlList", angularDataService, navigationService, detectionControlDomain, tipSharedService, router);

        this.detectionControlListService = detectionControlListService;

        // Add your grid container and generic name.
        this.gridInfo.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.DETECTION_CONTROL_LIST_GRID_CONTAINER;
        this.gridInfo.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.DETECTION_CONTROL_LIST_GENERIC_NAME;

        this.domain = detectionControlDomain;
        this.angularDataService = angularDataService;

        this.vari = this.angularDataService.languageObject;
    }
    
    ngOnInit(): void {
        super.onInit();
    }
    
    ngAfterViewInit() {
        // This prepares and return all necessary info needed for the code maintenance grid, check the method for parameters and return infos.
        this.gridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<FmeDetectionControl, DetectionControlDomainEventTypes>(this.gridInfo, this.angularDataService, this.domain,
            this.codeMaintenanceListComponent.changeSelectedRow.bind(this.codeMaintenanceListComponent), 
            this.detectionControlListService.getListGridColumns(this.vari[0]), 
            this.codeMaintenanceListComponent.navToTab.bind(this.codeMaintenanceListComponent));
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}
