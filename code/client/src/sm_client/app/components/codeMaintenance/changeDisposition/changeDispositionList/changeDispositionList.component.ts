'use strict';
import { Component, OnDestroy, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import DataService from '../../../../common/dataservice/dataService';
import { ChangeDispositionListService } from './changeDispositionList.service';
import {ChangeDispositionDomain, ChangeDispositionDomainEventTypes} from '../changeDisposition.domain';
import {UIRouter} from '@uirouter/angular';
import { GRID_CONTAINERS_GENERIC_NAMES } from '../../../../components/common/enums-angular';
import { GenericCodeMaintenanceUtils } from '../../genericCodeMaintenance/genericCodeMaintenance.utils';
import { CodeMaintenanceGridInfo } from '../../genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceListComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import BaseComponentController from '../../../baseComponent.controller';
import { CmChangeDisposition } from 'src/sm_client/app/common/dataservice/domain/cmChangeDisposition.model';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';

@Component({
	selector: 'change-disposition-list',
	templateUrl: './changeDispositionList.html'
  })
export class ChangeDispositionList extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    changeDispositionListService: ChangeDispositionListService;
    domain: ChangeDispositionDomain;
    dataService: DataService;
    vari: any[];
    gridInfo: CodeMaintenanceGridInfo<CmChangeDisposition> = {};
    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;

    constructor(changeDispositionListService: ChangeDispositionListService, dataService: DataService,
        changeDispositionDomain: ChangeDispositionDomain, 
        uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super("changeDispositionList", dataService, uiRouter, changeDispositionDomain, tipSharedService);

        this.changeDispositionListService = changeDispositionListService;

        this.gridInfo.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.CM_CHANGE_DISPOSITION_LIST_GRID_CONTAINER;
        this.gridInfo.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.CM_CHANGE_DISPOSITION_LIST_GENERIC_NAME;

        this.domain = changeDispositionDomain;
        this.dataService = dataService;

        this.vari = this.dataService.languageObject;
    }
    
    ngOnInit(): void {
        super.onInit();
    }
    
    ngAfterViewInit() {
        // This prepares and return all necessary info needed for the code maintenance grid, check the method for parameters and return infos.
        this.gridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<CmChangeDisposition, ChangeDispositionDomainEventTypes>(this.gridInfo, this.dataService, this.domain,
            this.codeMaintenanceListComponent.changeSelectedRow.bind(this.codeMaintenanceListComponent), 
            this.changeDispositionListService.getListGridColumns(this.vari[0]), 
            this.codeMaintenanceListComponent.navToTab.bind(this.codeMaintenanceListComponent));
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}
