'use strict';
import { Component, OnDestroy, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { CmEscalationListService } from './cmEscalationList.service';
import {CmEscalationDomain, CmEscalationDomainEventTypes} from '../cmEscalation.domain';
import {UIRouter} from '@uirouter/angular';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import BaseComponentController from 'src/sm_client/app/components/baseComponent.controller';
import DataService from 'src/sm_client/app/common/dataservice/dataService';
import { CodeMaintenanceGridInfo } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceListComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import { GRID_CONTAINERS_GENERIC_NAMES } from 'src/sm_client/app/components/common/enums-angular';
import { GenericCodeMaintenanceUtils } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils';
import { CmRecord } from 'src/sm_client/app/common/dataservice/domain/cmRecord.model';

@Component({
	selector: 'cm-escalation-list',
	templateUrl: './cmEscalationList.html'
  })
export class CmEscalationList extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    cmEscalationListService: CmEscalationListService;
    domain: CmEscalationDomain;
    dataService: DataService;
    vari: any[];
    gridInfo: CodeMaintenanceGridInfo<CmRecord> = {};
    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;

    constructor(cmEscalationListService: CmEscalationListService, dataService: DataService,
        cmEscalationDomain: CmEscalationDomain, 
        uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super("cmEscalationList", dataService, uiRouter, cmEscalationDomain, tipSharedService);

        this.cmEscalationListService = cmEscalationListService;
        this.gridInfo.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.CM_ESCALATION_GRID_CONTAINER;
        this.gridInfo.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.CM_ESCALATION_GRID_GENERIC_NAME;

        this.domain = cmEscalationDomain;
        this.dataService = dataService;

        this.vari = this.dataService.languageObject;
    }
    
    ngOnInit(): void {
        super.onInit();
    }
    
    ngAfterViewInit() {
        // This prepares and return all necessary info needed for the code maintenance grid, check the method for parameters and return infos.
        this.gridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<CmRecord, CmEscalationDomainEventTypes>(this.gridInfo, this.dataService, this.domain,
            this.codeMaintenanceListComponent.changeSelectedRow.bind(this.codeMaintenanceListComponent), 
            this.cmEscalationListService.getListGridColumns(this.vari[0]), 
            this.codeMaintenanceListComponent.navToTab.bind(this.codeMaintenanceListComponent));
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}
