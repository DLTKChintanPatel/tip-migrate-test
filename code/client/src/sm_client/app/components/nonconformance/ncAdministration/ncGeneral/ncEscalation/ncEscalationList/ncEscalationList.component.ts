'use strict';
import { Component, OnDestroy, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { NcEscalationListService } from './ncEscalationList.service';
import {NcEscalationDomain, NcEscalationDomainEventTypes} from '../ncEscalation.domain';
import {UIRouter} from '@uirouter/angular';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import BaseComponentController from 'src/sm_client/app/components/baseComponent.controller';
import DataService from 'src/sm_client/app/common/dataservice/dataService';
import { CodeMaintenanceGridInfo } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceListComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import { GRID_CONTAINERS_GENERIC_NAMES } from 'src/sm_client/app/components/common/enums-angular';
import { GenericCodeMaintenanceUtils } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils';
import { Nonconform } from 'src/sm_client/app/common/dataservice/domain/nonconform.model';

@Component({
	selector: 'disposition-code-list',
	templateUrl: './ncEscalationList.html'
  })
export class NcEscalationList extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    ncEscalationListService: NcEscalationListService;
    domain: NcEscalationDomain;
    dataService: DataService;
    vari: any[];
    gridInfo: CodeMaintenanceGridInfo<Nonconform> = {};
    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;

    constructor(ncEscalationListService: NcEscalationListService, dataService: DataService,
        ncEscalationDomain: NcEscalationDomain, 
        uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super("ncEscalationList", dataService, uiRouter, ncEscalationDomain, tipSharedService);

        this.ncEscalationListService = ncEscalationListService;
        this.gridInfo.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.NC_ESCALATION_GRID_CONTAINER;
        this.gridInfo.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.NC_ESCALATION_GRID_GENERIC_NAME;

        this.domain = ncEscalationDomain;
        this.dataService = dataService;

        this.vari = this.dataService.languageObject;
    }
    
    ngOnInit(): void {
        super.onInit();
    }
    
    ngAfterViewInit() {
        // This prepares and return all necessary info needed for the code maintenance grid, check the method for parameters and return infos.
        this.gridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<Nonconform, NcEscalationDomainEventTypes>(this.gridInfo, this.dataService, this.domain,
            this.codeMaintenanceListComponent.changeSelectedRow.bind(this.codeMaintenanceListComponent), 
            this.ncEscalationListService.getListGridColumns(this.vari[0]), 
            this.codeMaintenanceListComponent.navToTab.bind(this.codeMaintenanceListComponent));
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}
