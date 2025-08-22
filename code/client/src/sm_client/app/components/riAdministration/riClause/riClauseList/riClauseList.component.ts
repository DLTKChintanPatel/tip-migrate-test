// LINT_TAG E16412611EF5A80FA1C8F6C87B3D2F9C849ACB810DA669242CCE0786D371FE1E
'use strict';

import { Component, OnDestroy, OnInit, Inject, ViewChild, AfterViewInit } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { RiClauseListService } from './riClauseList.service';
import {RiClauseDomain, RiClauseDomainEventTypes} from '../riClause.domain';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { GRID_CONTAINERS_GENERIC_NAMES } from '../../../../components/common/enums-angular';
import BaseComponentController from '../../../baseComponent.controller';
import {GClauseCode} from "src/sm_client/app/common/dataservice/domain/gClauseCode.model";
import {TipSharedService} from "../../../../sharedTools/tipSharedService.service";
import {GenericCodeMaintenanceUtils} from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils";
import {CodeMaintenanceGridInfo} from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types";
import {GenericCodeMaintenanceListComponent} from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component";
import { GenericCodeMaintenanceComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipCodeMaintenanceModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceListModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenanceList/tipCodeMaintenanceList.module';

@Component({
	selector: 'ri-clause-list',
	templateUrl: './riClauseList.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceListComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceListModule
    ]
  })
export class RiClauseList extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    riClauseListService: RiClauseListService;
    domain: RiClauseDomain;
    angularDataService: AngularDataService;
    vari: any[];
    gridInfo: CodeMaintenanceGridInfo<GClauseCode> = {};
    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;

    constructor(riClauseListService: RiClauseListService, angularDataService: AngularDataService,
        riClauseDomain: RiClauseDomain, 
        navigationService : NavigationService, tipSharedService: TipSharedService) {
        super("riClauseList", angularDataService, navigationService, riClauseDomain, tipSharedService);

        this.riClauseListService = riClauseListService;

        this.gridInfo.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.RI_CLAUSE_GRID_CONTAINER;
        this.gridInfo.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.RI_CLAUSE_GRID_GENERIC_NAME;

        this.domain = riClauseDomain;
        this.angularDataService = angularDataService;

        this.vari = this.angularDataService.languageObject;
    }
    
    ngOnInit(): void {
        super.onInit();
    }
    
    ngAfterViewInit() {
        this.gridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<GClauseCode, RiClauseDomainEventTypes>(this.gridInfo, this.angularDataService, this.domain,
            this.codeMaintenanceListComponent.changeSelectedRow.bind(this.codeMaintenanceListComponent), 
            this.riClauseListService.getListGridColumns(this.vari[0]), 
            this.codeMaintenanceListComponent.navToTab.bind(this.codeMaintenanceListComponent));
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}
