// LINT_TAG E16412611EF5A80FA1C8F6C87B3D2F9C849ACB810DA669242CCE0786D371FE1E
'use strict';

import { Component, OnDestroy, OnInit,ViewChild, AfterViewInit } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { DmDepartmentToApprovalRelationListService } from './dmDepartmentToApprovalRelationList.service';
import {DmDepartmentToApprovalRelationDomain, DmDepartmentToApprovalRelationDomainEventTypes} from '../dmDepartmentToApprovalRelation.domain';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { GRID_CONTAINERS_GENERIC_NAMES } from '../../../../components/common/enums-angular';
import { GenericCodeMaintenanceUtils } from '../../genericCodeMaintenance/genericCodeMaintenance.utils';
import { CodeMaintenanceGridInfo } from '../../genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceListComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import BaseComponentController from '../../../baseComponent.controller';
import { GDepartments } from 'src/sm_client/app/common/dataservice/domain/gDepartments.model';
import { GenericCodeMaintenanceComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipCodeMaintenanceModule } from '../../tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceListModule } from '../../tipCodeMaintenanceList/tipCodeMaintenanceList.module';

@Component({
	selector: 'dm-department-to-approval-relation-list',
	templateUrl: './dmDepartmentToApprovalRelationList.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceListComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceListModule
    ]
  })
export class DmDepartmentToApprovalRelationList extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    dmDepartmentToApprovalRelationListService: DmDepartmentToApprovalRelationListService;
    domain: DmDepartmentToApprovalRelationDomain;
    angularDataService: AngularDataService;
    vari: any[];
    gridInfo: CodeMaintenanceGridInfo<GDepartments> = {};
    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;

    constructor(dmDepartmentToApprovalRelationListService: DmDepartmentToApprovalRelationListService,
        dmDepartmentToApprovalRelationDomain: DmDepartmentToApprovalRelationDomain, 
        navigationService: NavigationService, tipSharedService: TipSharedService) {
        super("dmDepartmentToApprovalRelationList", tipSharedService.angularDataService, navigationService, dmDepartmentToApprovalRelationDomain, tipSharedService);

        this.dmDepartmentToApprovalRelationListService = dmDepartmentToApprovalRelationListService;

        // Add your grid container and generic name.
        this.gridInfo.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.DM_DEPT_TO_APPROVAL_GRP_LIST_GRID_CONTAINER;
        this.gridInfo.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.DM_DEPT_TO_APPROVAL_GRP_LIST_GENERIC_NAME;

        this.domain = dmDepartmentToApprovalRelationDomain;
        this.angularDataService = tipSharedService.angularDataService;

        this.vari = this.angularDataService.languageObject;
    }
    
    ngOnInit(): void {
        super.onInit();
    }
    
    ngAfterViewInit() {
        // This prepares and return all necessary info needed for the code maintenance grid, check the method for parameters and return infos.
        this.gridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<GDepartments, DmDepartmentToApprovalRelationDomainEventTypes>(this.gridInfo, this.angularDataService, this.domain,
            this.codeMaintenanceListComponent.changeSelectedRow.bind(this.codeMaintenanceListComponent), 
            this.dmDepartmentToApprovalRelationListService.getListGridColumns(this.vari[0]), 
            this.codeMaintenanceListComponent.navToTab.bind(this.codeMaintenanceListComponent));
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}
