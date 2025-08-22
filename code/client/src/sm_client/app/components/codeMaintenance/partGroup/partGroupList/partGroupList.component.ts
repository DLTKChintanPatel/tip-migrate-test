// LINT_TAG E16412611EF5A80FA1C8F6C87B3D2F9C849ACB810DA669242CCE0786D371FE1E
'use strict';

import { Component, OnDestroy, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { PartGroupListService } from './partGroupList.service';
import {PartGroupDomain, PartGroupDomainEventTypes} from '../partGroup.domain';
import { GRID_CONTAINERS_GENERIC_NAMES } from '../../../../components/common/enums-angular';
import { GenericCodeMaintenanceUtils } from '../../genericCodeMaintenance/genericCodeMaintenance.utils';
import { CodeMaintenanceGridInfo } from '../../genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceListComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import BaseComponentController from '../../../baseComponent.controller';
import { PartGroupDTO } from 'src/sm_client/app/common/dataservice/dto/partGroupDTO.model';
import { GenericCodeMaintenanceComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipCodeMaintenanceModule } from '../../tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceListModule } from '../../tipCodeMaintenanceList/tipCodeMaintenanceList.module';
@Component({
	selector: 'part-group-list',
	templateUrl: './partGroupList.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceListComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceListModule
    ]
  })
export class PartGroupList extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    partGroupListService: PartGroupListService;
    domain: PartGroupDomain;
    angularDataService: AngularDataService;
    vari: any[];
    gridInfo: CodeMaintenanceGridInfo<PartGroupDTO> = {};
    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;

    constructor(partGroupListService: PartGroupListService, 
            partGroupDomain: PartGroupDomain, tipSharedService: TipSharedService) {
        super("partGroupList", tipSharedService.angularDataService, tipSharedService.navigationService, partGroupDomain, tipSharedService);

        this.partGroupListService = partGroupListService;

        this.gridInfo.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.PART_GROUP_LIST_GRID_CONTAINER;
        this.gridInfo.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.PART_GROUP_LIST_GRID_GENERIC_NAME; 

        this.domain = partGroupDomain;
        this.angularDataService = tipSharedService.angularDataService;

        this.vari = this.angularDataService.languageObject;
    }
    
    ngOnInit(): void {
        super.onInit();
    }
    
    ngAfterViewInit() {
        this.gridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<PartGroupDTO, PartGroupDomainEventTypes>(this.gridInfo, this.angularDataService, this.domain,
            this.codeMaintenanceListComponent.changeSelectedRow.bind(this.codeMaintenanceListComponent), 
            this.partGroupListService.getListGridColumns(this.vari[0]), 
            this.codeMaintenanceListComponent.navToTab.bind(this.codeMaintenanceListComponent));
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}
