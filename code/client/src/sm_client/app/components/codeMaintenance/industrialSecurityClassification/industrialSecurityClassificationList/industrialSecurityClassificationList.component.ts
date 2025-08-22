'use strict';
import { Component, OnDestroy, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { IndustrialSecurityClassificationListService } from './industrialSecurityClassificationList.service';
import {IndustrialSecurityClassificationDomain, IndustrialSecurityClassificationDomainEventTypes} from '../industrialSecurityClassification.domain';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { GRID_CONTAINERS_GENERIC_NAMES } from '../../../../components/common/enums-angular';
import { GenericCodeMaintenanceUtils } from '../../genericCodeMaintenance/genericCodeMaintenance.utils';
import { CodeMaintenanceGridInfo } from '../../genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceListComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import BaseComponentController from '../../../baseComponent.controller';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { GtIndustrialSecClassResponseDTO } from 'src/sm_client/app/common/dataservice/dto/gtIndustrialSecClassResponseDTO.model';
import { GenericCodeMaintenanceComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipCodeMaintenanceModule } from '../../tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceListModule } from '../../tipCodeMaintenanceList/tipCodeMaintenanceList.module';

@Component({
	selector: 'industrial-security-classification-list',
	templateUrl: './industrialSecurityClassificationList.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceListComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceListModule
    ]
  })
export class IndustrialSecurityClassificationList extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    industrialSecurityClassificationListService: IndustrialSecurityClassificationListService;
    domain: IndustrialSecurityClassificationDomain;
    angularDataService: AngularDataService;
    vari: any[];
    gridInfo: CodeMaintenanceGridInfo<GtIndustrialSecClassResponseDTO> = {};
    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;

    constructor(industrialSecurityClassificationListService: IndustrialSecurityClassificationListService, angularDataService: AngularDataService,
        industrialSecurityClassificationDomain: IndustrialSecurityClassificationDomain, 
        navigationService : NavigationService, tipSharedService: TipSharedService) {
        super("industrialSecurityClassificationList", angularDataService, navigationService, industrialSecurityClassificationDomain, tipSharedService);

        this.industrialSecurityClassificationListService = industrialSecurityClassificationListService;
        this.gridInfo.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.INDUSTRIAL_SECURITY_CLASSIFICATION_LIST_GRID_CONTAINER;
        this.gridInfo.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.INDUSTRIAL_SECURITY_CLASSIFICATION_LIST_GENERIC_NAME;

        this.domain = industrialSecurityClassificationDomain;
        this.angularDataService = angularDataService;

        this.vari = this.angularDataService.languageObject;
    }
    
    ngOnInit(): void {
        super.onInit();
    }
    
    ngAfterViewInit() {
        // This prepares and return all necessary info needed for the code maintenance grid, check the method for parameters and return infos.
        this.gridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<GtIndustrialSecClassResponseDTO, IndustrialSecurityClassificationDomainEventTypes>(this.gridInfo, this.angularDataService, this.domain,
            this.codeMaintenanceListComponent.changeSelectedRow.bind(this.codeMaintenanceListComponent), 
            this.industrialSecurityClassificationListService.getListGridColumns(this.vari[0]), 
            this.codeMaintenanceListComponent.navToTab.bind(this.codeMaintenanceListComponent));
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}
