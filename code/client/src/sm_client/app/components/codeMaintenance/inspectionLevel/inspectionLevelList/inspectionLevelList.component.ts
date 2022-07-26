// LINT_TAG E16412611EF5A80FA1C8F6C87B3D2F9C849ACB810DA669242CCE0786D371FE1E
'use strict';

import { Component, OnDestroy, OnInit, Inject, ViewChild, AfterViewInit } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import DataService from '../../../../common/dataservice/dataService';
import { InspectionLevelListService } from './inspectionLevelList.service';
import {InspectionLevelDomain, InspectionLevelDomainEventTypes} from '../inspectionLevel.domain';
import {UIRouter} from '@uirouter/angular';

import { CODE_MAINTENANCE_TABS, DOMAIN_EVENT_TYPES, GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from '../../../../components/common/enums-angular';
import { GenericCodeMaintenanceUtils } from '../../genericCodeMaintenance/genericCodeMaintenance.utils';
import { CodeMaintenanceGridInfo } from '../../genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceListComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import BaseComponentController from '../../../baseComponent.controller';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { InspectionLevelListRequestDTO } from 'src/sm_client/app/common/dataservice/domain/inspectionLevelListRequestDTO.model';
import { GSampleLevelsDTO } from 'src/sm_client/app/common/dataservice/domain/gSampleLevelsDTO.model';

@Component({
	selector: 'inspection-level-list',
	templateUrl: './inspectionLevelList.html'
  })
export class InspectionLevelList extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    inspectionLevelListService: InspectionLevelListService;
    domain: InspectionLevelDomain;
    dataService: DataService;
    vari: any[];
    messageDialogBoxService: MessageDialogBoxService;
    gridInfo: CodeMaintenanceGridInfo<GSampleLevelsDTO> = {};
    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;

    constructor(inspectionLevelListService: InspectionLevelListService, dataService: DataService,
        inspectionLevelDomain: InspectionLevelDomain, messageDialogBoxService: MessageDialogBoxService,
        uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super("inspectionLevelList", dataService, uiRouter, inspectionLevelDomain, tipSharedService);

        this.inspectionLevelListService = inspectionLevelListService;
        this.messageDialogBoxService = messageDialogBoxService;

        // Add your grid container and generic name.
        this.gridInfo.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.INSPECTION_LEVEL_GRID_CONTAINER;
        this.gridInfo.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.INSPECTION_LEVEL_GRID_GENERIC_NAME;

        this.domain = inspectionLevelDomain;
        this.dataService = dataService;

        this.vari = this.dataService.languageObject;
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
        });
    }
    
    ngOnInit(): void {
        super.onInit();
    }
    
    ngAfterViewInit() {
        // This prepares and return all necessary info needed for the code maintenance grid, check the method for parameters and return infos.
        this.gridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<GSampleLevelsDTO, InspectionLevelDomainEventTypes>(this.gridInfo, this.dataService, this.domain,
            this.codeMaintenanceListComponent.changeSelectedRow.bind(this.codeMaintenanceListComponent), 
            this.inspectionLevelListService.getListGridColumns(this.vari[0]), 
            this.codeMaintenanceListComponent.navToTab.bind(this.codeMaintenanceListComponent));

        if (this.domain.loadData) {
            this.domain.loadData = false;
            this.loadData();
        }
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}
