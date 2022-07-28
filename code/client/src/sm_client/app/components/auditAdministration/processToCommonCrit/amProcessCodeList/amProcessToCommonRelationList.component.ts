// LINT_TAG E16412611EF5A80FA1C8F6C87B3D2F9C849ACB810DA669242CCE0786D371FE1E
'use strict';

import { Component, OnDestroy, OnInit, Inject, ViewChild, AfterViewInit } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import DataService from '../../../../common/dataservice/dataService';
import { AmProcessToCommonRelationListService } from './amProcessToCommonRelationList.service';
import {AmProcessToCommonRelationDomain, ProcessToCommonRelationDomainEventTypes} from '../amProcessToCommonRelation.domain';
import {UIRouter} from '@uirouter/angular';

import { GRID_CONTAINERS_GENERIC_NAMES } from '../../../../components/common/enums-angular';
import { GProcessCode } from 'src/sm_client/app/common/dataservice/domain/GProcessCode.model';
import MessageDialogBoxService from "../../../messageDialogBox/messageDialogBox.service";
import { CodeMaintenanceGridInfo } from "../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types";
import { GenericCodeMaintenanceListComponent } from '../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import { GenericCodeMaintenanceUtils } from '../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils';
import BaseComponentController from "../../../baseComponent.controller";

@Component({
	selector: 'process-to-common-relation-list',
	templateUrl: './amProcessToCommonRelationList.html'
  })
export class ProcessToCommonRelationList extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    processToCommonRelationListService: AmProcessToCommonRelationListService;
    domain: AmProcessToCommonRelationDomain;
    dataService: DataService;
    vari: any[];
    gridInfo: CodeMaintenanceGridInfo<GProcessCode> = {};
    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;

    constructor(processToCommonRelationListService: AmProcessToCommonRelationListService, dataService: DataService,
                processToCommonRelationDomain: AmProcessToCommonRelationDomain, messageDialogBoxService: MessageDialogBoxService,
                uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super("processToCommonRelationList", dataService, uiRouter, processToCommonRelationDomain, tipSharedService);

        this.processToCommonRelationListService = processToCommonRelationListService;

        this.gridInfo.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.PROCESS_TO_COMMON_RELATION_GRID_CONTAINER;
        this.gridInfo.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.PROCESS_TO_COMMON_RELATION_GRID_GENERIC_NAME;

        this.domain = processToCommonRelationDomain;
        this.dataService = dataService;

        this.vari = this.dataService.languageObject;
    }
    
    ngOnInit(): void {
        super.onInit();
    }
    
    ngAfterViewInit() {
        this.gridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<GProcessCode, ProcessToCommonRelationDomainEventTypes>(this.gridInfo, this.dataService, this.domain,
            this.codeMaintenanceListComponent.changeSelectedRow.bind(this.codeMaintenanceListComponent), 
            this.processToCommonRelationListService.getListGridColumns(this.vari[0]), 
            this.codeMaintenanceListComponent.navToTab.bind(this.codeMaintenanceListComponent));
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}
