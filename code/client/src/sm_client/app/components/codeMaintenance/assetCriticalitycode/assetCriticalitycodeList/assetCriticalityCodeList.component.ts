'use strict';
import { Component, OnDestroy, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import DataService from '../../../../common/dataservice/dataService';
import { AssetCriticalityCodeListService } from './assetCriticalityCodeList.service';
import {AssetCriticalityCodeDomain, AssetCriticalityCodeDomainEventTypes} from '../assetCriticalityCode.domain';
import {UIRouter} from '@uirouter/angular';
import { GRID_CONTAINERS_GENERIC_NAMES } from '../../../../components/common/enums-angular';
import { GenericCodeMaintenanceUtils } from '../../genericCodeMaintenance/genericCodeMaintenance.utils';
import { CodeMaintenanceGridInfo } from '../../genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceListComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import BaseComponentController from '../../../baseComponent.controller';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { GtToolCriticalityResponseDTO } from 'src/sm_client/app/common/dataservice/dto/gtToolCriticalityResponseDTO.model';

@Component({
	selector: 'asset-criticality-code-list',
	templateUrl: './assetCriticalityCodeList.html'
  })
export class AssetCriticalityCodeList extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    assetCriticalityCodeListService: AssetCriticalityCodeListService;
    domain: AssetCriticalityCodeDomain;
    dataService: DataService;
    vari: any[];
    gridInfo: CodeMaintenanceGridInfo<GtToolCriticalityResponseDTO> = {};
    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;

    constructor(assetCriticalityCodeListService: AssetCriticalityCodeListService, dataService: DataService,
        assetCriticalityCodeDomain: AssetCriticalityCodeDomain, 
        uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super("assetCriticalityCodeList", dataService, uiRouter, assetCriticalityCodeDomain, tipSharedService);

        this.assetCriticalityCodeListService = assetCriticalityCodeListService;
        this.gridInfo.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.ASSET_ASSET_CRITICALITY_LIST_GRID_CONTAINER;
        this.gridInfo.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.ASSET_CRITICALITY_LIST_GENERIC_NAME;

        this.domain = assetCriticalityCodeDomain;
        this.dataService = dataService;

        this.vari = this.dataService.languageObject;
    }
    
    ngOnInit(): void {
        super.onInit();
    }
    
    ngAfterViewInit() {
        // This prepares and return all necessary info needed for the code maintenance grid, check the method for parameters and return infos.
        this.gridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<GtToolCriticalityResponseDTO, AssetCriticalityCodeDomainEventTypes>(this.gridInfo, this.dataService, this.domain,
            this.codeMaintenanceListComponent.changeSelectedRow.bind(this.codeMaintenanceListComponent), 
            this.assetCriticalityCodeListService.getListGridColumns(this.vari[0]), 
            this.codeMaintenanceListComponent.navToTab.bind(this.codeMaintenanceListComponent));
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}
