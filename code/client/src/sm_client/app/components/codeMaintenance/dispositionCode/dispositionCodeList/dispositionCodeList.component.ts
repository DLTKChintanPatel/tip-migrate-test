'use strict';
import { Component, OnDestroy, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { DispositionCodeListService } from './dispositionCodeList.service';
import {DispositionCodeDomain, DispositionCodeDomainEventTypes} from '../dispositionCode.domain';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { GRID_CONTAINERS_GENERIC_NAMES } from '../../../../components/common/enums-angular';
import { GenericCodeMaintenanceUtils } from '../../genericCodeMaintenance/genericCodeMaintenance.utils';
import { CodeMaintenanceGridInfo } from '../../genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceListComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import BaseComponentController from '../../../baseComponent.controller';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { GDispCodes } from 'src/sm_client/app/common/dataservice/domain/gDispCodes.model';
import { GenericCodeMaintenanceComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipCodeMaintenanceModule } from '../../tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceListModule } from '../../tipCodeMaintenanceList/tipCodeMaintenanceList.module';

@Component({
	selector: 'disposition-code-list',
	templateUrl: './dispositionCodeList.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceListComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceListModule
    ]
  })
export class DispositionCodeList extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    dispositionCodeListService: DispositionCodeListService;
    domain: DispositionCodeDomain;
    angularDataService: AngularDataService;
    vari: any[];
    gridInfo: CodeMaintenanceGridInfo<GDispCodes> = {};
    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;

    constructor(dispositionCodeListService: DispositionCodeListService, angularDataService: AngularDataService,
        dispositionCodeDomain: DispositionCodeDomain, 
        navigationService: NavigationService, tipSharedService: TipSharedService) {
        super("dispositionCodeList", angularDataService, navigationService, dispositionCodeDomain, tipSharedService);

        this.dispositionCodeListService = dispositionCodeListService;
        this.gridInfo.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.NC_DISPOSITION_CODE_GRID_CONTAINER;
        this.gridInfo.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.NC_DISPOSITION_CODE_GRID_GENERIC_NAME;

        this.domain = dispositionCodeDomain;
        this.angularDataService = angularDataService;

        this.vari = this.angularDataService.languageObject;
    }
    
    ngOnInit(): void {
        super.onInit();
    }
    
    ngAfterViewInit() {
        // This prepares and return all necessary info needed for the code maintenance grid, check the method for parameters and return infos.
        this.gridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<GDispCodes, DispositionCodeDomainEventTypes>(this.gridInfo, this.angularDataService, this.domain,
            this.codeMaintenanceListComponent.changeSelectedRow.bind(this.codeMaintenanceListComponent), 
            this.dispositionCodeListService.getListGridColumns(this.vari[0]), 
            this.codeMaintenanceListComponent.navToTab.bind(this.codeMaintenanceListComponent));
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}
