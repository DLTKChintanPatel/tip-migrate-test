// LINT_TAG E16412611EF5A80FA1C8F6C87B3D2F9C849ACB810DA669242CCE0786D371FE1E
'use strict';

import { Component, OnDestroy, OnInit, Inject, ViewChild, AfterViewInit } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import DataService from '../../../../common/dataservice/dataService';
import { AngularPartGroupListService } from './angularPartGroupList.service';
import {AngularPartGroupDomain, AngularPartGroupDomainEventTypes} from '../angularPartGroup.domain';
import {UIRouter} from '@uirouter/angular';

import { GRID_CONTAINERS_GENERIC_NAMES } from '../../../../components/common/enums-angular';
import { GenericCodeMaintenanceUtils } from '../../genericCodeMaintenance/genericCodeMaintenance.utils';
import { CodeMaintenanceGridInfo } from '../../genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceListComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import BaseComponentController from '../../../baseComponent.controller';
import { PartGroupDTO } from 'src/sm_client/app/common/dataservice/dto/partGroupDTO.model';
@Component({
	selector: 'angular-part-group-list',
	templateUrl: './angularPartGroupList.html'
  })
export class AngularPartGroupList extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    angularPartGroupListService: AngularPartGroupListService;
    domain: AngularPartGroupDomain;
    dataService: DataService;
    vari: any[];
    gridInfo: CodeMaintenanceGridInfo<PartGroupDTO> = {};
    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;

    constructor(angularPartGroupListService: AngularPartGroupListService, 
            angularPartGroupDomain: AngularPartGroupDomain, tipSharedService: TipSharedService) {
        super("angularPartGroupList", tipSharedService.dataService, tipSharedService.uiRouter, angularPartGroupDomain, tipSharedService);

        this.angularPartGroupListService = angularPartGroupListService;

        // Add your grid container and generic name.
        this.gridInfo.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.PART_GROUP_LIST_GRID_CONTAINER;
        this.gridInfo.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.PART_GROUP_LIST_GRID_GENERIC_NAME; 

        this.domain = angularPartGroupDomain;
        this.dataService = tipSharedService.dataService;

        this.vari = this.dataService.languageObject;
    }
    
    ngOnInit(): void {
        super.onInit();
    }
    
    ngAfterViewInit() {
        // This prepares and return all necessary info needed for the code maintenance grid, check the method for parameters and return infos.
        this.gridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<PartGroupDTO, AngularPartGroupDomainEventTypes>(this.gridInfo, this.dataService, this.domain,
            this.codeMaintenanceListComponent.changeSelectedRow.bind(this.codeMaintenanceListComponent), 
            this.angularPartGroupListService.getListGridColumns(this.vari[0]), 
            this.codeMaintenanceListComponent.navToTab.bind(this.codeMaintenanceListComponent));
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}
