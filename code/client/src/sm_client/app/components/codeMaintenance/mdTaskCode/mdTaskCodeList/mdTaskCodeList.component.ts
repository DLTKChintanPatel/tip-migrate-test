// LINT_TAG E16412611EF5A80FA1C8F6C87B3D2F9C849ACB810DA669242CCE0786D371FE1E
'use strict';

import { Component, OnDestroy, OnInit, Inject, ViewChild, AfterViewInit } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { MdTaskCodeListService } from './mdTaskCodeList.service';
import {MdTaskCodeDomain, MdTaskCodeDomainEventTypes} from '../mdTaskCode.domain';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { GRID_CONTAINERS_GENERIC_NAMES } from '../../../../components/common/enums-angular';
import { GenericCodeMaintenanceUtils } from '../../genericCodeMaintenance/genericCodeMaintenance.utils';
import { CodeMaintenanceGridInfo } from '../../genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceListComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import BaseComponentController from '../../../baseComponent.controller';
import { GTaskCode } from 'src/sm_client/app/common/dataservice/domain/gTaskCode.model';
import { BasicDropdownElement } from 'src/sm_client/app/types/tipBasicTypes';
import { GenericCodeMaintenanceComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipCodeMaintenanceModule } from '../../tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceListModule } from '../../tipCodeMaintenanceList/tipCodeMaintenanceList.module';

@Component({
	selector: 'md-task-code-list',
	templateUrl: './mdTaskCodeList.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceListComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceListModule
    ]
  })
export class MdTaskCodeList extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    mdTaskCodeListService: MdTaskCodeListService;
    domain: MdTaskCodeDomain;
    angularDataService: AngularDataService;
    vari: any[];
    gridInfo: CodeMaintenanceGridInfo<GTaskCode> = {};
    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;
    taskPlanCompletionRadioItems: BasicDropdownElement[];

    constructor(mdTaskCodeListService: MdTaskCodeListService, angularDataService: AngularDataService,
        mdTaskCodeDomain: MdTaskCodeDomain, 
        navigationService : NavigationService, tipSharedService: TipSharedService) {
        super("mdTaskCodeList", angularDataService, navigationService, mdTaskCodeDomain, tipSharedService);

        this.mdTaskCodeListService = mdTaskCodeListService;

        // Add your grid container and generic name.
        this.gridInfo.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.MD_TASK_CODE_GRID_CONTAINER;
        this.gridInfo.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.MD_TASK_CODE_GRID_GENERIC_NAME;

        this.domain = mdTaskCodeDomain;
        this.angularDataService = angularDataService;

        this.vari = this.angularDataService.languageObject;
    }
    
    ngOnInit(): void {
        super.onInit();
        this.taskPlanCompletionRadioItems = [
            {
                "id": "P",
                "name": this.getVariMessage('PRE_APPROVAL')
            }, 
            {
                "id": "T",
                "name": this.getVariMessage('POST_APPROVAL')
            }
    ];
    }
    
    ngAfterViewInit() {
        // This prepares and return all necessary info needed for the code maintenance grid, check the method for parameters and return infos.
        this.gridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<GTaskCode, MdTaskCodeDomainEventTypes>(this.gridInfo, this.angularDataService, this.domain,
            this.codeMaintenanceListComponent.changeSelectedRow.bind(this.codeMaintenanceListComponent), 
            this.mdTaskCodeListService.getListGridColumns(this.vari[0]), 
            this.codeMaintenanceListComponent.navToTab.bind(this.codeMaintenanceListComponent));
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}
