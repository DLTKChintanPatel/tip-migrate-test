// LINT_TAG E16412611EF5A80FA1C8F6C87B3D2F9C849ACB810DA669242CCE0786D371FE1E
'use strict';

import { Component, OnDestroy, OnInit, Inject, ViewChild, AfterViewInit } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import DataService from '../../../../common/dataservice/dataService';
import { TmEscalationListService } from './tmEscalationList.service';
import {TmEscalationDomain, TmEscalationDomainEventTypes} from '../tmEscalation.domain';
import {UIRouter} from '@uirouter/angular';

import { GRID_CONTAINERS_GENERIC_NAMES } from '../../../../components/common/enums-angular';
import { GenericCodeMaintenanceUtils } from '../../genericCodeMaintenance/genericCodeMaintenance.utils';
import { CodeMaintenanceGridInfo } from '../../genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceListComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import BaseComponentController from '../../../baseComponent.controller';
import { GSkillsToEmp } from 'src/sm_client/app/common/dataservice/domain/GSkillsToEmp.model';

@Component({
	selector: 'tm-escalation-list',
	templateUrl: './tmEscalationList.html'
  })
export class TmEscalationList extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    tmEscalationListService: TmEscalationListService;
    domain: TmEscalationDomain;
    dataService: DataService;
    vari: any[];
    gridInfo: CodeMaintenanceGridInfo<GSkillsToEmp> = {};
    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;

    constructor(tmEscalationListService: TmEscalationListService, dataService: DataService,
        tmEscalationDomain: TmEscalationDomain, 
        uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super("tmEscalationList", dataService, uiRouter, tmEscalationDomain, tipSharedService);

        this.tmEscalationListService = tmEscalationListService;

        this.gridInfo.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.TM_ESCALATION_GRID_CONTAINER;
        this.gridInfo.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.TM_ESCALATION_GRID_GENERIC_NAME;

        this.domain = tmEscalationDomain;
        this.dataService = dataService;

        this.vari = this.dataService.languageObject;
    }
    
    ngOnInit(): void {
        super.onInit();
    }
    
    ngAfterViewInit() {
        // This prepares and return all necessary info needed for the code maintenance grid, check the method for parameters and return infos.
        this.gridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<GSkillsToEmp, TmEscalationDomainEventTypes>(this.gridInfo, this.dataService, this.domain,
            this.codeMaintenanceListComponent.changeSelectedRow.bind(this.codeMaintenanceListComponent), 
            this.tmEscalationListService.getListGridColumns(this.vari[0]), 
            this.codeMaintenanceListComponent.navToTab.bind(this.codeMaintenanceListComponent));
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}
