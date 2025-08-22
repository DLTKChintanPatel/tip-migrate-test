// LINT_TAG E16412611EF5A80FA1C8F6C87B3D2F9C849ACB810DA669242CCE0786D371FE1E
'use strict';

import { Component, OnDestroy, OnInit, Inject, ViewChild, AfterViewInit } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { ChPersonOrApprovalGroupListService } from './chPersonOrApprovalGroupList.service';
import {ChPersonOrApprovalGroupDomain, ChPersonOrApprovalGroupDomainEventTypes, RecordType} from '../chPersonOrApprovalGroup.domain';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { GRID_CONTAINERS_GENERIC_NAMES } from '../../../../components/common/enums-angular';
import BaseComponentController from '../../../baseComponent.controller';
import { CodeMaintenanceGridInfo } from 'src/sm_client/app/components/codeMaintenance/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceUtils } from 'src/sm_client/app/components/codeMaintenance/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils';
import { GenericCodeMaintenanceListComponent } from 'src/sm_client/app/components/codeMaintenance/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import { gridDoubleClick } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { GenericCodeMaintenanceComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipCodeMaintenanceModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceListModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenanceList/tipCodeMaintenanceList.module';

@Component({
	selector: 'ch-person-or-approval-group-list',
	templateUrl: './chPersonOrApprovalGroupList.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceListComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceListModule
    ],
    
  })
export class ChPersonOrApprovalGroupList extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    chPersonOrApprovalGroupListService: ChPersonOrApprovalGroupListService;
    domain: ChPersonOrApprovalGroupDomain;
    angularDataService: AngularDataService;
    vari: any[];
    gridInfo: CodeMaintenanceGridInfo<RecordType> = {};
    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;

    constructor(chPersonOrApprovalGroupListService: ChPersonOrApprovalGroupListService, angularDataService: AngularDataService,
        chPersonOrApprovalGroupDomain: ChPersonOrApprovalGroupDomain, 
        navigationService : NavigationService, tipSharedService: TipSharedService) {
        super("chPersonOrApprovalGroupList", angularDataService, navigationService, chPersonOrApprovalGroupDomain, tipSharedService);

        this.chPersonOrApprovalGroupListService = chPersonOrApprovalGroupListService;

        // Add your grid container and generic name.
        this.gridInfo.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.CH_PERSON_OR_APPROVAL_GROUP_GRID_CONTAINER;
        this.gridInfo.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.CH_PERSON_OR_APPROVAL_GROUP_GRID_GENERIC_NAME;

        this.domain = chPersonOrApprovalGroupDomain;
        this.vari = this.angularDataService.languageObject;
    }
    
    ngOnInit(): void {
        super.onInit();
    }
    
    ngAfterViewInit() {
        // This prepares and return all necessary info needed for the code maintenance grid, check the method for parameters and return infos.
        this.gridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<RecordType, ChPersonOrApprovalGroupDomainEventTypes>(this.gridInfo, this.angularDataService, this.domain,
            this.codeMaintenanceListComponent.changeSelectedRow.bind(this.codeMaintenanceListComponent), 
            this.chPersonOrApprovalGroupListService.getListGridColumns(this.vari[0], this.domain.queriedScreen), 
            this.codeMaintenanceListComponent.navToTab.bind(this.codeMaintenanceListComponent));

        this.gridInfo. gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (!gridDoubleClick(e)) {
                    this.domain.setCurrentSelectedRecord(e.data);
                    this.domain.setCurrentRecordIndex(this.domain.getCurrentGridResults().indexOf(e.data));
                    this.codeMaintenanceListComponent.changeSelectedRow();
                }
            }
        };

    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}
