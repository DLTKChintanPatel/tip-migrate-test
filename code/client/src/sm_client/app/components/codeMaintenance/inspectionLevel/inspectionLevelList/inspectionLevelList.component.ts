// LINT_TAG E16412611EF5A80FA1C8F6C87B3D2F9C849ACB810DA669242CCE0786D371FE1E
'use strict';

import { Component, OnDestroy, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { InspectionLevelListService } from './inspectionLevelList.service';
import {InspectionLevelDomain, InspectionLevelDomainEventTypes} from '../inspectionLevel.domain';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from '../../../../components/common/enums-angular';
import { GenericCodeMaintenanceUtils } from '../../genericCodeMaintenance/genericCodeMaintenance.utils';
import { CodeMaintenanceGridInfo } from '../../genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceListComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import BaseComponentController from '../../../baseComponent.controller';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { InspectionLevelListRequestDTO } from 'src/sm_client/app/common/dataservice/domain/inspectionLevelListRequestDTO.model';
import { GSampleLevelsDTO } from 'src/sm_client/app/common/dataservice/domain/gSampleLevelsDTO.model';
import { GenericCodeMaintenanceComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipCodeMaintenanceModule } from '../../tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceListModule } from '../../tipCodeMaintenanceList/tipCodeMaintenanceList.module';

@Component({
	selector: 'inspection-level-list',
	templateUrl: './inspectionLevelList.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceListComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceListModule
    ]
  })
export class InspectionLevelList extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    inspectionLevelListService: InspectionLevelListService;
    domain: InspectionLevelDomain;
    angularDataService: AngularDataService;
    vari: any[];
    messageDialogBoxService: MessageDialogBoxService;
    gridInfo: CodeMaintenanceGridInfo<GSampleLevelsDTO> = {};
    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;

    constructor(inspectionLevelListService: InspectionLevelListService, angularDataService: AngularDataService,
        inspectionLevelDomain: InspectionLevelDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService : NavigationService, tipSharedService: TipSharedService) {
        super("inspectionLevelList", angularDataService, navigationService, inspectionLevelDomain, tipSharedService);

        this.inspectionLevelListService = inspectionLevelListService;
        this.messageDialogBoxService = messageDialogBoxService;

        // Add your grid container and generic name.
        this.gridInfo.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.INSPECTION_LEVEL_GRID_CONTAINER;
        this.gridInfo.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.INSPECTION_LEVEL_GRID_GENERIC_NAME;

        this.domain = inspectionLevelDomain;
        this.angularDataService = angularDataService;

        this.vari = this.angularDataService.languageObject;
    }

    loadData() {
        let params : InspectionLevelListRequestDTO = {
            businessUnit: this.userData.businessUnit
        };
        this.inspectionLevelListService.getInspectionLevel(params).subscribe(data => {
            if (data.message) {
                this.warningMessage = data.message;
                this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.originalGridData = data.inspectionLevelList;
                this.domain.currentRecordIndex = 0;
                this.domain.currentSelectedRecord = {};
            }   
            this.prepareGridInfo();
        });
    }
    
    ngOnInit(): void {
        super.onInit();
    }
    
    ngAfterViewInit() {
        if (this.domain.loadData) {
            this.domain.loadData = false;
            this.loadData();
        } else {
            this.prepareGridInfo();
        }
    }

    prepareGridInfo() {
        this.gridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<GSampleLevelsDTO, InspectionLevelDomainEventTypes>(this.gridInfo, this.angularDataService, this.domain,
            this.codeMaintenanceListComponent.changeSelectedRow.bind(this.codeMaintenanceListComponent), 
            this.inspectionLevelListService.getListGridColumns(this.vari[0]), 
            this.codeMaintenanceListComponent.navToTab.bind(this.codeMaintenanceListComponent)); 
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}
