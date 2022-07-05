// LINT_TAG E16412611EF5A80FA1C8F6C87B3D2F9C849ACB810DA669242CCE0786D371FE1E
'use strict';

import { Component, OnDestroy, OnInit, Inject, ViewChild, AfterViewInit } from '@angular/core';
import DataService from '../../../../common/dataservice/dataService';
import { ChangePriorityListService } from './changePriorityList.service';
import {ChangePriorityDomain, ChangePriorityDomainEventTypes} from '../changePriority.domain';
import {UIRouter} from '@uirouter/angular';

import { GRID_CONTAINERS_GENERIC_NAMES } from '../../../../components/common/enums-angular';
import { GenericCodeMaintenanceUtils } from '../../genericCodeMaintenance/genericCodeMaintenance.utils';
import { CodeMaintenanceGridInfo } from '../../genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceListComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import BaseComponentController from '../../../baseComponent.controller';
import {CmChangePriority} from "../../../../common/dataservice/domain/cmChangePriority.model";
import {TipSharedService} from "../../../../sharedTools/tipSharedService.service";

@Component({
	selector: 'change-priority-list',
	templateUrl: './changePriorityList.html'
  })
export class ChangePriorityList extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    changePriorityListService: ChangePriorityListService;
    domain: ChangePriorityDomain;
    dataService: DataService;
    vari: any[];
    gridInfo: CodeMaintenanceGridInfo<CmChangePriority> = {};
    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;

    constructor(changePriorityListService: ChangePriorityListService, dataService: DataService,
        changePriorityDomain: ChangePriorityDomain, 
        uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super("changePriorityList", dataService, uiRouter, changePriorityDomain, tipSharedService);

        this.changePriorityListService = changePriorityListService;

        this.gridInfo.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.CHANGE_PRIORITY_GRID_CONTAINER;
        this.gridInfo.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.CHANGE_PRIORITY_GRID_GENERIC_NAME;

        this.domain = changePriorityDomain;
        this.dataService = dataService;

        this.vari = this.dataService.languageObject;
    }
    
    ngOnInit(): void {
        super.onInit();
    }
    
    ngAfterViewInit() {
        this.gridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<CmChangePriority, ChangePriorityDomainEventTypes>(this.gridInfo, this.dataService, this.domain,
            this.codeMaintenanceListComponent.changeSelectedRow.bind(this.codeMaintenanceListComponent), 
            this.changePriorityListService.getListGridColumns(this.vari[0]), 
            this.codeMaintenanceListComponent.navToTab.bind(this.codeMaintenanceListComponent));
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}
