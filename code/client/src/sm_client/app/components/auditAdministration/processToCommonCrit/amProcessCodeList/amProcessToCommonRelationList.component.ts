'use strict';

import { Component, OnDestroy, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { AmProcessToCommonRelationListService } from './amProcessToCommonRelationList.service';
import {AmProcessToCommonRelationDomain, ProcessToCommonRelationDomainEventTypes} from '../amProcessToCommonRelation.domain';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';

import { GRID_CONTAINERS_GENERIC_NAMES } from '../../../../components/common/enums-angular';
import { GProcessCode } from 'src/sm_client/app/common/dataservice/domain/GProcessCode.model';
import MessageDialogBoxService from "../../../messageDialogBox/messageDialogBox.service";
import { CodeMaintenanceGridInfo } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types";
import { GenericCodeMaintenanceListComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import { GenericCodeMaintenanceUtils } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils';
import BaseComponentController from "../../../baseComponent.controller";
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
@Component({
	selector: 'process-to-common-relation-list',
	templateUrl: './amProcessToCommonRelationList.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent, GenericCodeMaintenanceListComponent]
  })
export class ProcessToCommonRelationList extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    processToCommonRelationListService: AmProcessToCommonRelationListService;
    domain: AmProcessToCommonRelationDomain;
    angularDataService: AngularDataService;
    vari: any[];
    gridInfo: CodeMaintenanceGridInfo<GProcessCode> = {};
    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;

    constructor(processToCommonRelationListService: AmProcessToCommonRelationListService, angularDataService: AngularDataService,
                processToCommonRelationDomain: AmProcessToCommonRelationDomain, messageDialogBoxService: MessageDialogBoxService,
                navigationService : NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("processToCommonRelationList", angularDataService, navigationService, processToCommonRelationDomain, tipSharedService, router);

        this.processToCommonRelationListService = processToCommonRelationListService;

        this.gridInfo.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.PROCESS_TO_COMMON_RELATION_GRID_CONTAINER;
        this.gridInfo.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.PROCESS_TO_COMMON_RELATION_GRID_GENERIC_NAME;

        this.domain = processToCommonRelationDomain;
        this.angularDataService = angularDataService;

        this.vari = this.angularDataService.languageObject;
    }
    
    ngOnInit(): void {
        super.onInit();
    }
    
    ngAfterViewInit() {
        this.gridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<GProcessCode, ProcessToCommonRelationDomainEventTypes>(this.gridInfo, this.angularDataService, this.domain,
            this.codeMaintenanceListComponent.changeSelectedRow.bind(this.codeMaintenanceListComponent), 
            this.processToCommonRelationListService.getListGridColumns(this.vari[0]), 
            this.codeMaintenanceListComponent.navToTab.bind(this.codeMaintenanceListComponent));
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}
