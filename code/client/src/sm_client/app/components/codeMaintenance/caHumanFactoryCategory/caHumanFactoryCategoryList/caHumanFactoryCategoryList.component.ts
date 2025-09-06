'use strict';

import { Component, OnDestroy, OnInit, Inject, ViewChild, AfterViewInit } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { CaHumanFactoryCategoryListService } from './caHumanFactoryCategoryList.service';
import {CaHumanFactoryCategoryDomain, CaHumanFactoryCategoryDomainEventTypes} from '../caHumanFactoryCategory.domain';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';

import { GRID_CONTAINERS_GENERIC_NAMES } from '../../../../components/common/enums-angular';
import { GenericCodeMaintenanceUtils } from '../../genericCodeMaintenance/genericCodeMaintenance.utils';
import { CodeMaintenanceGridInfo } from '../../genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceListComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import BaseComponentController from '../../../baseComponent.controller';
import { CaHumanFactorCategory } from 'src/sm_client/app/common/dataservice/domain/caHumanFactorCategory.model';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
@Component({
	selector: 'ca-human-factory-category-list',
	templateUrl: './caHumanFactoryCategoryList.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent, GenericCodeMaintenanceListComponent]
  })
export class CaHumanFactoryCategoryList extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    caHumanFactoryCategoryListService: CaHumanFactoryCategoryListService;
    domain: CaHumanFactoryCategoryDomain;
    angularDataService: AngularDataService;
    vari: any[];
    gridInfo: CodeMaintenanceGridInfo<CaHumanFactorCategory> = {};
    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;

    constructor(caHumanFactoryCategoryListService: CaHumanFactoryCategoryListService, angularDataService: AngularDataService,
        caHumanFactoryCategoryDomain: CaHumanFactoryCategoryDomain, 
        navigationService : NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("caHumanFactoryCategoryList", angularDataService, navigationService, caHumanFactoryCategoryDomain, tipSharedService, router);

        this.caHumanFactoryCategoryListService = caHumanFactoryCategoryListService;

        // Add your grid container and generic name.
        this.gridInfo.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.CA_HUMAN_FACTORY_CATEGORY_GRID_CONTAINER;
        this.gridInfo.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.CA_HUMAN_FACTORY_CATEGORY_GRID_GENERIC_NAME;

        this.domain = caHumanFactoryCategoryDomain;
        this.angularDataService = angularDataService;

        this.vari = this.angularDataService.languageObject;
    }
    
    ngOnInit(): void {
        super.onInit();
    }
    
    ngAfterViewInit() {
        // This prepares and return all necessary info needed for the code maintenance grid, check the method for parameters and return infos.
        this.gridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<CaHumanFactorCategory, CaHumanFactoryCategoryDomainEventTypes>(this.gridInfo, this.angularDataService, this.domain,
            this.codeMaintenanceListComponent.changeSelectedRow.bind(this.codeMaintenanceListComponent), 
            this.caHumanFactoryCategoryListService.getListGridColumns(this.vari[0]), 
            this.codeMaintenanceListComponent.navToTab.bind(this.codeMaintenanceListComponent));
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}
