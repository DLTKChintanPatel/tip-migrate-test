'use strict';

import { Component, OnDestroy, OnInit, viewChild, AfterViewInit, ChangeDetectionStrategy, signal } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { PreventionControlListService } from './preventionControlList.service';
import {PreventionControlDomain, PreventionControlDomainEventTypes} from '../preventionControl.domain';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { GRID_CONTAINERS_GENERIC_NAMES } from '../../../../components/common/enums-angular';
import { GenericCodeMaintenanceUtils } from '../../genericCodeMaintenance/genericCodeMaintenance.utils';
import { CodeMaintenanceGridInfo } from '../../genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceListComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import BaseComponentController from '../../../baseComponent.controller';
import { FmePreventionControl } from 'src/sm_client/app/common/dataservice/domain/fmePreventionControl.model';
import { CommonModule } from '@angular/common';
@Component({
	selector: 'prevention-control-list',
	templateUrl: './preventionControlList.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
    standalone: true,
    imports: [
        CommonModule,
        GenericCodeMaintenanceListComponent
    ]
})
export class PreventionControlList extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    preventionControlListService: PreventionControlListService;
    domain: PreventionControlDomain;
    angularDataService: AngularDataService;
    vari: any[];
    gridInfo = signal<CodeMaintenanceGridInfo<FmePreventionControl>>({});
    codeMaintenanceListComponent = viewChild<GenericCodeMaintenanceListComponent>(GenericCodeMaintenanceListComponent);

    constructor(preventionControlListService: PreventionControlListService, angularDataService: AngularDataService,
        preventionControlDomain: PreventionControlDomain, 
        navigationService : NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("preventionControlList", angularDataService, navigationService, preventionControlDomain, tipSharedService, router);

        this.preventionControlListService = preventionControlListService;

        // Add your grid container and generic name.
        this.gridInfo.update(info => ({
            ...info,
            gridContainer: GRID_CONTAINERS_GENERIC_NAMES.PREVENTION_CONTROL_LIST_GRID_CONTAINER,
            gridGenericName: GRID_CONTAINERS_GENERIC_NAMES.PREVENTION_CONTROL_LIST_GENERIC_NAME

        }))

        this.domain = preventionControlDomain;
        this.angularDataService = angularDataService;

        this.vari = this.angularDataService.languageObject;
    }
    
    ngOnInit(): void {
        super.onInit();
    }
    
    ngAfterViewInit() {
        // This prepares and return all necessary info needed for the code maintenance grid, check the method for parameters and return infos.
        let gridInfoTemp = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<FmePreventionControl, PreventionControlDomainEventTypes>(
            this.gridInfo(), this.angularDataService, this.domain,
            this.codeMaintenanceListComponent().changeSelectedRow.bind(this.codeMaintenanceListComponent), 
            this.preventionControlListService.getListGridColumns(this.vari[0]), 
            this.codeMaintenanceListComponent().navToTab.bind(this.codeMaintenanceListComponent)
        );
        this.gridInfo.set(gridInfoTemp);
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}
