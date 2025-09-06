'use strict';
import { Component, OnDestroy, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { FederalSupplyCodeListService } from './federalSupplyCodeList.service';
import {FederalSupplyCodeDomain, FederalSupplyCodeDomainEventTypes} from '../federalSupplyCode.domain';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { GRID_CONTAINERS_GENERIC_NAMES } from '../../../../components/common/enums-angular';
import { GenericCodeMaintenanceUtils } from '../../genericCodeMaintenance/genericCodeMaintenance.utils';
import { CodeMaintenanceGridInfo } from '../../genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceListComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import BaseComponentController from '../../../baseComponent.controller';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { GtFedSupplyCodeResponseDTO } from 'src/sm_client/app/common/dataservice/dto/gtFedSupplyCodeResponseDTO.model';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
@Component({
	selector: 'federal-supply-code-list',
	templateUrl: './federalSupplyCodeList.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent, GenericCodeMaintenanceListComponent]
  })
export class FederalSupplyCodeList extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    federalSupplyCodeListService: FederalSupplyCodeListService;
    domain: FederalSupplyCodeDomain;
    angularDataService: AngularDataService;
    vari: any[];
    gridInfo: CodeMaintenanceGridInfo<GtFedSupplyCodeResponseDTO> = {};
    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;

    constructor(federalSupplyCodeListService: FederalSupplyCodeListService, angularDataService: AngularDataService,
        federalSupplyCodeDomain: FederalSupplyCodeDomain, 
        navigationService : NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("federalSupplyCodeList", angularDataService, navigationService, federalSupplyCodeDomain, tipSharedService, router);

        this.federalSupplyCodeListService = federalSupplyCodeListService;
        this.gridInfo.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.FEDERAL_SUPPLY_CODE_LIST_GRID_CONTAINER;
        this.gridInfo.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.FEDERAL_SUPPLY_CODE_LIST_GENERIC_NAME;

        this.domain = federalSupplyCodeDomain;
        this.angularDataService = angularDataService;

        this.vari = this.angularDataService.languageObject;
    }
    
    ngOnInit(): void {
        super.onInit();
    }
    
    ngAfterViewInit() {
        // This prepares and return all necessary info needed for the code maintenance grid, check the method for parameters and return infos.
        this.gridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<GtFedSupplyCodeResponseDTO, FederalSupplyCodeDomainEventTypes>(this.gridInfo, this.angularDataService, this.domain,
            this.codeMaintenanceListComponent.changeSelectedRow.bind(this.codeMaintenanceListComponent), 
            this.federalSupplyCodeListService.getListGridColumns(this.vari[0]), 
            this.codeMaintenanceListComponent.navToTab.bind(this.codeMaintenanceListComponent));
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}
