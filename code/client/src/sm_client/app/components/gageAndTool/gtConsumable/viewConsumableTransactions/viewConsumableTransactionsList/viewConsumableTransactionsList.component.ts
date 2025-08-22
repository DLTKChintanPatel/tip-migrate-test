// LINT_TAG E16412611EF5A80FA1C8F6C87B3D2F9C849ACB810DA669242CCE0786D371FE1E
'use strict';

import { Component, OnDestroy, OnInit, Inject, ViewChild, AfterViewInit } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { ViewConsumableTransactionsListService } from './viewConsumableTransactionsList.service';
import {ViewConsumableTransactionsDomain, ViewConsumableTransactionsDomainEventTypes} from '../viewConsumableTransactions.domain';
// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../services/navigation.service';

import { GRID_CONTAINERS_GENERIC_NAMES } from '../../../../../components/common/enums-angular';
import { GenericCodeMaintenanceUtils } from 'src/sm_client/app/components/codeMaintenance/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils';
import { CodeMaintenanceGridInfo } from 'src/sm_client/app/components/codeMaintenance/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceListComponent } from 'src/sm_client/app/components/codeMaintenance/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import BaseComponentController from '../../../../baseComponent.controller';
import { TempEmptyModel } from 'src/sm_client/app/common/dataservice/domain/tempEmptyModel.model';
import { GtInventoryTrans } from 'src/sm_client/app/common/dataservice/domain/gtInventoryTrans.model';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipCodeMaintenanceModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceListModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenanceList/tipCodeMaintenanceList.module';

@Component({
	selector: 'view-consumable-transactions-list',
	templateUrl: './viewConsumableTransactionsList.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceListComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceListModule
    ],
    
  })
export class ViewConsumableTransactionsList extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    viewConsumableTransactionsListService: ViewConsumableTransactionsListService;
    domain: ViewConsumableTransactionsDomain;
    angularDataService: AngularDataService;
    vari: any[];
    gridInfo: CodeMaintenanceGridInfo<TempEmptyModel> = {};
    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;

    constructor(viewConsumableTransactionsListService: ViewConsumableTransactionsListService, angularDataService: AngularDataService,
        viewConsumableTransactionsDomain: ViewConsumableTransactionsDomain, 
        navigationService : NavigationService, tipSharedService: TipSharedService) {
        super("viewConsumableTransactionsList", angularDataService, navigationService, viewConsumableTransactionsDomain, tipSharedService);

        this.viewConsumableTransactionsListService = viewConsumableTransactionsListService;

        // Add your grid container and generic name.
        this.gridInfo.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.VIEW_CONSUMABLE_TRANSACTIONS_GRID_CONTAINER;
        this.gridInfo.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.VIEW_CONSUMABLE_TRANSACTIONS_GRID_GENERIC_NAME;

        this.domain = viewConsumableTransactionsDomain;
        this.angularDataService = angularDataService;

        this.vari = this.angularDataService.languageObject;
    }
    
    ngOnInit(): void {
        super.onInit();
    }
    
    ngAfterViewInit() {
        // This prepares and return all necessary info needed for the code maintenance grid, check the method for parameters and return infos.
        this.gridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<GtInventoryTrans, ViewConsumableTransactionsDomainEventTypes>(this.gridInfo, this.angularDataService, this.domain,
            this.codeMaintenanceListComponent.changeSelectedRow.bind(this.codeMaintenanceListComponent), 
            this.viewConsumableTransactionsListService.getListGridColumns(this.vari[0]), 
            this.codeMaintenanceListComponent.navToTab.bind(this.codeMaintenanceListComponent));
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}
