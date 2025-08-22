// LINT_TAG E16412611EF5A80FA1C8F6C87B3D2F9C849ACB810DA669242CCE0786D371FE1E
'use strict';

import { Component, OnDestroy, OnInit, Inject, ViewChild, AfterViewInit } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { RiSkipLotGeneralListService } from './riSkipLotGeneralList.service';
import {RiSkipLotGeneralDomain, RiSkipLotGeneralDomainEventTypes} from '../riSkipLotGeneral.domain';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { GRID_CONTAINERS_GENERIC_NAMES } from '../../../../components/common/enums-angular';
import { GenericCodeMaintenanceUtils } from '../../genericCodeMaintenance/genericCodeMaintenance.utils';
import { CodeMaintenanceGridInfo } from '../../genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceListComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import BaseComponentController from '../../../baseComponent.controller';
import { RiSkipLotTmpl } from 'src/sm_client/app/common/dataservice/domain/RiSkipLotTmpl.model';
import { GenericCodeMaintenanceComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipCodeMaintenanceModule } from '../../tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceListModule } from '../../tipCodeMaintenanceList/tipCodeMaintenanceList.module';

@Component({
	selector: 'ri-skip-lot-general-list',
	templateUrl: './riSkipLotGeneralList.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceListComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceListModule
    ]
  })
export class RiSkipLotGeneralList extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    riSkipLotGeneralListService: RiSkipLotGeneralListService;
    domain: RiSkipLotGeneralDomain;
    angularDataService: AngularDataService;
    vari: any[];
    gridInfo: CodeMaintenanceGridInfo<RiSkipLotTmpl> = {};
    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;

    constructor(riSkipLotGeneralListService: RiSkipLotGeneralListService, angularDataService: AngularDataService,
        riSkipLotGeneralDomain: RiSkipLotGeneralDomain, 
        navigationService : NavigationService, tipSharedService: TipSharedService) {
        super("riSkipLotGeneralList", angularDataService, navigationService, riSkipLotGeneralDomain, tipSharedService);

        this.riSkipLotGeneralListService = riSkipLotGeneralListService;

        this.gridInfo.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.RI_SKIP_LOT_GENERAL_GRID_CONTAINER;
        this.gridInfo.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.RI_SKIP_LOT_GENERAL_GRID_GENERIC_NAME;

        this.domain = riSkipLotGeneralDomain;
        this.angularDataService = angularDataService;

        this.vari = this.angularDataService.languageObject;
    }
    
    ngOnInit(): void {
        super.onInit();
    }
    
    ngAfterViewInit() {
        // This prepares and return all necessary info needed for the code maintenance grid, check the method for parameters and return infos.
        this.gridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<RiSkipLotTmpl, RiSkipLotGeneralDomainEventTypes>(this.gridInfo, this.angularDataService, this.domain,
            this.codeMaintenanceListComponent.changeSelectedRow.bind(this.codeMaintenanceListComponent), 
            this.riSkipLotGeneralListService.getListGridColumns(this.vari[0]), 
            this.codeMaintenanceListComponent.navToTab.bind(this.codeMaintenanceListComponent));
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}
