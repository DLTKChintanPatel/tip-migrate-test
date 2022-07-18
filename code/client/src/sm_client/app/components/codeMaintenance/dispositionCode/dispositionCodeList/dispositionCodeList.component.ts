'use strict';
import { Component, OnDestroy, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import DataService from '../../../../common/dataservice/dataService';
import { DispositionCodeListService } from './dispositionCodeList.service';
import {DispositionCodeDomain, DispositionCodeDomainEventTypes} from '../dispositionCode.domain';
import {UIRouter} from '@uirouter/angular';
import { GRID_CONTAINERS_GENERIC_NAMES } from '../../../../components/common/enums-angular';
import { GenericCodeMaintenanceUtils } from '../../genericCodeMaintenance/genericCodeMaintenance.utils';
import { CodeMaintenanceGridInfo } from '../../genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceListComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import BaseComponentController from '../../../baseComponent.controller';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { GDispCodes } from 'src/sm_client/app/common/dataservice/domain/gDispCodes.model';

@Component({
	selector: 'disposition-code-list',
	templateUrl: './dispositionCodeList.html'
  })
export class DispositionCodeList extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    dispositionCodeListService: DispositionCodeListService;
    domain: DispositionCodeDomain;
    dataService: DataService;
    vari: any[];
    gridInfo: CodeMaintenanceGridInfo<GDispCodes> = {};
    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;

    constructor(dispositionCodeListService: DispositionCodeListService, dataService: DataService,
        dispositionCodeDomain: DispositionCodeDomain, 
        uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super("dispositionCodeList", dataService, uiRouter, dispositionCodeDomain, tipSharedService);

        this.dispositionCodeListService = dispositionCodeListService;
        this.gridInfo.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.NC_DISPOSITION_CODE_GRID_CONTAINER;
        this.gridInfo.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.NC_DISPOSITION_CODE_GRID_GENERIC_NAME;

        this.domain = dispositionCodeDomain;
        this.dataService = dataService;

        this.vari = this.dataService.languageObject;
    }
    
    ngOnInit(): void {
        super.onInit();
    }
    
    ngAfterViewInit() {
        // This prepares and return all necessary info needed for the code maintenance grid, check the method for parameters and return infos.
        this.gridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<GDispCodes, DispositionCodeDomainEventTypes>(this.gridInfo, this.dataService, this.domain,
            this.codeMaintenanceListComponent.changeSelectedRow.bind(this.codeMaintenanceListComponent), 
            this.dispositionCodeListService.getListGridColumns(this.vari[0]), 
            this.codeMaintenanceListComponent.navToTab.bind(this.codeMaintenanceListComponent));
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}
