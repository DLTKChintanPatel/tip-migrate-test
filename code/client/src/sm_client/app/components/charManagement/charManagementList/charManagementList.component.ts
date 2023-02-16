// LINT_TAG E16412611EF5A80FA1C8F6C87B3D2F9C849ACB810DA669242CCE0786D371FE1E
'use strict';

import { Component, OnDestroy, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { CharManagementListService } from './charManagementList.service';
import {CharManagementDomain, CharManagementDomainEventTypes} from '../charManagement.domain';

import { CharManagementCommonController } from '../charManagementCommon.controller';
import DataService from 'src/sm_client/app/common/dataservice/dataService';
import { CodeMaintenanceGridInfo } from '../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceUtils } from '../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils';
import { GenericCodeMaintenanceListComponent } from '../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import { GRID_CONTAINERS_GENERIC_NAMES } from '../../common/enums-angular';
import { GCharMangMentQueryDTO } from 'src/sm_client/app/common/dataservice/dto/gCharMangMentQueryDTO.model';

@Component({
	selector: 'char-management-list',
	templateUrl: './charManagementList.html'
  })
export class CharManagementList extends CharManagementCommonController implements OnInit, OnDestroy, AfterViewInit {
    charManagementListService: CharManagementListService;
    domain: CharManagementDomain;
    dataService: DataService;
    vari: any[];
    gridInfo: CodeMaintenanceGridInfo<GCharMangMentQueryDTO> = {};
    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;

    constructor(charManagementListService: CharManagementListService, 
            charManagementDomain: CharManagementDomain, tipSharedService: TipSharedService) {
        super("charManagementList", tipSharedService.dataService, tipSharedService.uiRouter, charManagementDomain, tipSharedService);

        this.charManagementListService = charManagementListService;

        // Add your grid container and generic name.
        this.gridInfo.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.CHAR_MANAGEMENT_LIST_CONTAINER;
        this.gridInfo.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.CHAR_MANAGEMENT_LIST_GENERIC_NAME;

        this.domain = charManagementDomain;
        this.dataService = tipSharedService.dataService;

        this.vari = this.dataService.languageObject;
    }
    
    ngOnInit(): void {
        super.onInit();
    }
    
    ngAfterViewInit() {
        // This prepares and return all necessary info needed for the code maintenance grid, check the method for parameters and return infos.
        this.gridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<GCharMangMentQueryDTO, CharManagementDomainEventTypes>(this.gridInfo, this.dataService, this.domain,
            this.codeMaintenanceListComponent.changeSelectedRow.bind(this.codeMaintenanceListComponent), 
            this.charManagementListService.getListGridColumns(this.vari[0]), 
            this.codeMaintenanceListComponent.navToTab.bind(this.codeMaintenanceListComponent));
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}
