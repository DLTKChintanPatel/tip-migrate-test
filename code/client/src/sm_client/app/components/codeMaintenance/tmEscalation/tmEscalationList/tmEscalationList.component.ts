'use strict';

import { Component, OnDestroy, OnInit, Inject, ViewChild, AfterViewInit } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TmEscalationListService } from './tmEscalationList.service';
import {TmEscalationDomain, TmEscalationDomainEventTypes} from '../tmEscalation.domain';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { GRID_CONTAINERS_GENERIC_NAMES } from '../../../../components/common/enums-angular';
import { GenericCodeMaintenanceUtils } from '../../genericCodeMaintenance/genericCodeMaintenance.utils';
import { CodeMaintenanceGridInfo } from '../../genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceListComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import BaseComponentController from '../../../baseComponent.controller';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { GSkillsToEmp } from 'src/sm_client/app/common/dataservice/domain/gSkillsToEmp.model';
@Component({
	selector: 'tm-escalation-list',
	templateUrl: './tmEscalationList.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent, GenericCodeMaintenanceListComponent]
  })
export class TmEscalationList extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    tmEscalationListService: TmEscalationListService;
    domain: TmEscalationDomain;
    angularDataService: AngularDataService;
    vari: any[];
    gridInfo: CodeMaintenanceGridInfo<GSkillsToEmp> = {};
    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;

    constructor(tmEscalationListService: TmEscalationListService, angularDataService: AngularDataService,
        tmEscalationDomain: TmEscalationDomain, 
        navigationService : NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("tmEscalationList", angularDataService, navigationService, tmEscalationDomain, tipSharedService, router);

        this.tmEscalationListService = tmEscalationListService;

        this.gridInfo.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.TM_ESCALATION_GRID_CONTAINER;
        this.gridInfo.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.TM_ESCALATION_GRID_GENERIC_NAME;

        this.domain = tmEscalationDomain;
        this.angularDataService = angularDataService;

        this.vari = this.angularDataService.languageObject;
    }
    
    ngOnInit(): void {
        super.onInit();
    }
    
    ngAfterViewInit() {
        // This prepares and return all necessary info needed for the code maintenance grid, check the method for parameters and return infos.
        this.gridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<GSkillsToEmp, TmEscalationDomainEventTypes>(this.gridInfo, this.angularDataService, this.domain,
            this.codeMaintenanceListComponent.changeSelectedRow.bind(this.codeMaintenanceListComponent), 
            this.tmEscalationListService.getListGridColumns(this.vari[0]), 
            this.codeMaintenanceListComponent.navToTab.bind(this.codeMaintenanceListComponent));
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}
