'use strict';

import { Component, OnDestroy, OnInit, Inject, ViewChild, AfterViewInit } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { RiClauseListService } from './riClauseList.service';
import {RiClauseDomain, RiClauseDomainEventTypes} from '../riClause.domain';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { GRID_CONTAINERS_GENERIC_NAMES } from '../../../../components/common/enums-angular';
import BaseComponentController from '../../../baseComponent.controller';
import {GClauseCode} from "src/sm_client/app/common/dataservice/domain/gClauseCode.model";
import {TipSharedService} from "../../../../sharedTools/tipSharedService.service";
import {GenericCodeMaintenanceUtils} from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils";
import {CodeMaintenanceGridInfo} from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types";
import {GenericCodeMaintenanceListComponent} from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component";
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { CommonModule } from '@angular/common';
@Component({
	selector: 'ri-clause-list',
	templateUrl: './riClauseList.html',
    standalone: true,
    imports: [CommonModule, GenericCodeMaintenanceComponent, GenericCodeMaintenanceListComponent]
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
        navigationService : NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("riClauseList", angularDataService, navigationService, riClauseDomain, tipSharedService, router);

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
