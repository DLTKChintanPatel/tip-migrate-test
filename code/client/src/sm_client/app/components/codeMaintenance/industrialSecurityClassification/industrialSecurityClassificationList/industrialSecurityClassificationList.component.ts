'use strict';
import { Component, OnDestroy, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import DataService from '../../../../common/dataservice/dataService';
import { IndustrialSecurityClassificationListService } from './industrialSecurityClassificationList.service';
import {IndustrialSecurityClassificationDomain, IndustrialSecurityClassificationDomainEventTypes} from '../industrialSecurityClassification.domain';
import {UIRouter} from '@uirouter/angular';
import { GRID_CONTAINERS_GENERIC_NAMES } from '../../../../components/common/enums-angular';
import { GenericCodeMaintenanceUtils } from '../../genericCodeMaintenance/genericCodeMaintenance.utils';
import { CodeMaintenanceGridInfo } from '../../genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceListComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import BaseComponentController from '../../../baseComponent.controller';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { GtIndustrialSecClassResponseDTO } from 'src/sm_client/app/common/dataservice/dto/gtIndustrialSecClassResponseDTO.model';

@Component({
	selector: 'industrial-security-classification-list',
	templateUrl: './industrialSecurityClassificationList.html'
  })
export class IndustrialSecurityClassificationList extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    industrialSecurityClassificationListService: IndustrialSecurityClassificationListService;
    domain: IndustrialSecurityClassificationDomain;
    dataService: DataService;
    vari: any[];
    gridInfo: CodeMaintenanceGridInfo<GtIndustrialSecClassResponseDTO> = {};
    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;

    constructor(industrialSecurityClassificationListService: IndustrialSecurityClassificationListService, dataService: DataService,
        industrialSecurityClassificationDomain: IndustrialSecurityClassificationDomain, 
        uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super("industrialSecurityClassificationList", dataService, uiRouter, industrialSecurityClassificationDomain, tipSharedService);

        this.industrialSecurityClassificationListService = industrialSecurityClassificationListService;
        this.gridInfo.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.INDUSTRIAL_SECURITY_CLASSIFICATION_LIST_GRID_CONTAINER;
        this.gridInfo.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.INDUSTRIAL_SECURITY_CLASSIFICATION_LIST_GENERIC_NAME;

        this.domain = industrialSecurityClassificationDomain;
        this.dataService = dataService;

        this.vari = this.dataService.languageObject;
    }
    
    ngOnInit(): void {
        super.onInit();
    }
    
    ngAfterViewInit() {
        // This prepares and return all necessary info needed for the code maintenance grid, check the method for parameters and return infos.
        this.gridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<GtIndustrialSecClassResponseDTO, IndustrialSecurityClassificationDomainEventTypes>(this.gridInfo, this.dataService, this.domain,
            this.codeMaintenanceListComponent.changeSelectedRow.bind(this.codeMaintenanceListComponent), 
            this.industrialSecurityClassificationListService.getListGridColumns(this.vari[0]), 
            this.codeMaintenanceListComponent.navToTab.bind(this.codeMaintenanceListComponent));
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}
