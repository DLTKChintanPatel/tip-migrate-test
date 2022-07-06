'use strict';
import { Component, OnDestroy, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import DataService from '../../../../common/dataservice/dataService';
import { StandardClosureListService } from './standardClosureList.service';
import {StandardClosureDomain, StandardClosureDomainEventTypes} from '../standardClosure.domain';
import {UIRouter} from '@uirouter/angular';
import { GRID_CONTAINERS_GENERIC_NAMES } from '../../../../components/common/enums-angular';
import { GenericCodeMaintenanceUtils } from '../../genericCodeMaintenance/genericCodeMaintenance.utils';
import { CodeMaintenanceGridInfo } from '../../genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceListComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import BaseComponentController from '../../../baseComponent.controller';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { GStandardClosure } from 'src/sm_client/app/common/dataservice/domain/gStandardClosure.model';

@Component({
	selector: 'federal-supply-code-list',
	templateUrl: './standardClosureList.html'
  })
export class StandardClosureList extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    standardClosureListService: StandardClosureListService;
    domain: StandardClosureDomain;
    dataService: DataService;
    vari: any[];
    gridInfo: CodeMaintenanceGridInfo<GStandardClosure> = {};
    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;

    constructor(standardClosureListService: StandardClosureListService, dataService: DataService,
        standardClosureDomain: StandardClosureDomain, 
        uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super("standardClosureList", dataService, uiRouter, standardClosureDomain, tipSharedService);

        this.standardClosureListService = standardClosureListService;
        this.gridInfo.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.STANDARD_CLOSURE_LIST_GRID_CONTAINER;
        this.gridInfo.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.STANDARD_CLOSURE_LIST_GENERIC_NAME;

        this.domain = standardClosureDomain;
        this.dataService = dataService;

        this.vari = this.dataService.languageObject;
    }
    
    ngOnInit(): void {
        super.onInit();
    }
    
    ngAfterViewInit() {
        // This prepares and return all necessary info needed for the code maintenance grid, check the method for parameters and return infos.
        this.gridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<GStandardClosure, StandardClosureDomainEventTypes>(this.gridInfo, this.dataService, this.domain,
            this.codeMaintenanceListComponent.changeSelectedRow.bind(this.codeMaintenanceListComponent), 
            this.standardClosureListService.getListGridColumns(this.vari[0]), 
            this.codeMaintenanceListComponent.navToTab.bind(this.codeMaintenanceListComponent));
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}
