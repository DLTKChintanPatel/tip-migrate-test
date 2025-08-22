// LINT_TAG E16412611EF5A80FA1C8F6C87B3D2F9C849ACB810DA669242CCE0786D371FE1E
'use strict';

import { Component, OnDestroy, OnInit, Inject, ViewChild, AfterViewInit } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { ActionListService } from './actionList.service';
import {ActionDomain, ActionDomainEventTypes} from '../action.domain';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { GRID_CONTAINERS_GENERIC_NAMES } from '../../../../components/common/enums-angular';
import { GenericCodeMaintenanceUtils } from '../../genericCodeMaintenance/genericCodeMaintenance.utils';
import { CodeMaintenanceGridInfo } from '../../genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceListComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import BaseComponentController from '../../../baseComponent.controller';
import { GActionCodes } from 'src/sm_client/app/common/dataservice/domain/gActionCodes.model';
import { GenericCodeMaintenanceComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipCodeMaintenanceModule } from '../../tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceListModule } from '../../tipCodeMaintenanceList/tipCodeMaintenanceList.module';

@Component({
	selector: 'action-list',
	templateUrl: './actionList.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceListComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceListModule
    ]
  })
export class ActionList extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    actionListService: ActionListService;
    domain: ActionDomain;
    angularDataService: AngularDataService;
    vari: any[];
    gridInfo: CodeMaintenanceGridInfo<GActionCodes> = {};
    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;

    constructor(actionListService: ActionListService, angularDataService: AngularDataService,
        actionDomain: ActionDomain, 
        navigationService : NavigationService, tipSharedService: TipSharedService) {
        super("actionList", angularDataService, navigationService, actionDomain, tipSharedService);

        this.actionListService = actionListService;

        // Add your grid container and generic name.
        this.gridInfo.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.ACTION_LIST_GRID_CONTAINER;
        this.gridInfo.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.ACTION_LIST_GRID_GENERIC_NAME;

        this.domain = actionDomain;
        this.angularDataService = angularDataService;

        this.vari = this.angularDataService.languageObject;
    }
    
    ngOnInit(): void {
        super.onInit();
    }
    
    ngAfterViewInit() {
        // This prepares and return all necessary info needed for the code maintenance grid, check the method for parameters and return infos.
        this.gridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<GActionCodes, ActionDomainEventTypes>(this.gridInfo, this.angularDataService, this.domain,
            this.codeMaintenanceListComponent.changeSelectedRow.bind(this.codeMaintenanceListComponent), 
            this.actionListService.getListGridColumns(this.vari[0]), 
            this.codeMaintenanceListComponent.navToTab.bind(this.codeMaintenanceListComponent));
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}
