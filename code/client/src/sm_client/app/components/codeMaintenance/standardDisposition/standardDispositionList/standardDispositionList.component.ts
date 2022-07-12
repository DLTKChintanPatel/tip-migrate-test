'use strict';
import { Component, OnDestroy, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import DataService from '../../../../common/dataservice/dataService';
import { StandardDispositionListService } from './standardDispositionList.service';
import {StandardDispositionDomain, StandardDispositionDomainEventTypes} from '../standardDisposition.domain';
import {UIRouter} from '@uirouter/angular';
import { GRID_CONTAINERS_GENERIC_NAMES } from '../../../../components/common/enums-angular';
import { GenericCodeMaintenanceUtils } from '../../genericCodeMaintenance/genericCodeMaintenance.utils';
import { CodeMaintenanceGridInfo } from '../../genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceListComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import BaseComponentController from '../../../baseComponent.controller';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { GStandardDisp } from 'src/sm_client/app/common/dataservice/domain/gStandardDisp.model';

@Component({
	selector: 'standard-disposition-list',
	templateUrl: './standardDispositionList.html'
  })
export class StandardDispositionList extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    standardDispositionListService: StandardDispositionListService;
    domain: StandardDispositionDomain;
    dataService: DataService;
    vari: any[];
    gridInfo: CodeMaintenanceGridInfo<GStandardDisp> = {};
    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;

    constructor(standardDispositionListService: StandardDispositionListService, dataService: DataService,
        standardDispositionDomain: StandardDispositionDomain, 
        uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super("standardDispositionList", dataService, uiRouter, standardDispositionDomain, tipSharedService);

        this.standardDispositionListService = standardDispositionListService;
        this.gridInfo.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.STANDARD_DISPOSITION_LIST_GRID_CONTAINER;
        this.gridInfo.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.STANDARD_DISPOSITION_LIST_GENERIC_NAME;

        this.domain = standardDispositionDomain;
        this.dataService = dataService;

        this.vari = this.dataService.languageObject;
    }
    
    ngOnInit(): void {
        super.onInit();
    }
    
    ngAfterViewInit() {
        // This prepares and return all necessary info needed for the code maintenance grid, check the method for parameters and return infos.
        this.gridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<GStandardDisp, StandardDispositionDomainEventTypes>(this.gridInfo, this.dataService, this.domain,
            this.codeMaintenanceListComponent.changeSelectedRow.bind(this.codeMaintenanceListComponent), 
            this.standardDispositionListService.getListGridColumns(this.vari[0]), 
            this.codeMaintenanceListComponent.navToTab.bind(this.codeMaintenanceListComponent));
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}
