// LINT_TAG E16412611EF5A80FA1C8F6C87B3D2F9C849ACB810DA669242CCE0786D371FE1E
'use strict';

import { Component, OnDestroy, OnInit, Inject, ViewChild, AfterViewInit } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { DefectLocationToDefectRelationListService } from './defectLocationToDefectRelationList.service';
import {DefectLocationToDefectRelationDomain, DefectLocationToDefectRelationDomainEventTypes} from '../defectLocationToDefectRelation.domain';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { CodeMaintenanceGridInfo } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceUtils } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils';
import { GenericCodeMaintenanceListComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import { GRID_CONTAINERS_GENERIC_NAMES } from 'src/sm_client/app/components/common/enums-angular';
import { NcGeneralDefectLocationDataDTO } from 'src/sm_client/app/common/dataservice/dto/ncGeneralDefectLocationDataDTO.model';
import { DefectLocationToDefectRelationCommonController } from '../defectLocationToDefectRelationCommon.controller';
import { DefectLocationToDefectRelationService } from '../defectLocationToDefectRelation.service';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/codeMaintenance/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipCodeMaintenanceModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceListModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenanceList/tipCodeMaintenanceList.module';

@Component({
	selector: 'defect-location-to-defect-relation-list',
	templateUrl: './defectLocationToDefectRelationList.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceListComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceListModule
    ],
    
  })
export class DefectLocationToDefectRelationList extends DefectLocationToDefectRelationCommonController implements OnInit, OnDestroy, AfterViewInit {
    defectLocationToDefectRelationListService: DefectLocationToDefectRelationListService;
    domain: DefectLocationToDefectRelationDomain;
    angularDataService: AngularDataService;
    vari: any[];
    gridInfo: CodeMaintenanceGridInfo<NcGeneralDefectLocationDataDTO> = {};
    messageDialogBoxService: MessageDialogBoxService;

    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;

    constructor(defectLocationToDefectRelationListService: DefectLocationToDefectRelationListService, angularDataService: AngularDataService,
        defectLocationToDefectRelationDomain: DefectLocationToDefectRelationDomain, navigationService: NavigationService,
        tipSharedService: TipSharedService, messageDialogBoxService: MessageDialogBoxService, 
        defectLocationToDefectRelationService: DefectLocationToDefectRelationService) {
        super("defectLocationToDefectRelationList", defectLocationToDefectRelationService, angularDataService, messageDialogBoxService, 
            navigationService, defectLocationToDefectRelationDomain, tipSharedService);

        this.defectLocationToDefectRelationListService = defectLocationToDefectRelationListService;

        // Add your grid container and generic name.
        this.gridInfo.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.DEFECT_LOCATION_TO_DEFECT_RELATION_GRID_CONTAINER;
        this.gridInfo.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.DEFECT_LOCATION_TO_DEFECT_RELATION_GRID_GENERIC_NAME;

        this.domain = defectLocationToDefectRelationDomain;
        this.angularDataService = angularDataService;

        this.vari = this.angularDataService.languageObject;
    }
    
    ngOnInit(): void {
        super.onInit();
    }
    
    ngAfterViewInit() {
        this.gridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<NcGeneralDefectLocationDataDTO, DefectLocationToDefectRelationDomainEventTypes>(this.gridInfo, this.angularDataService, this.domain,
            this.codeMaintenanceListComponent.changeSelectedRow.bind(this.codeMaintenanceListComponent), 
            this.defectLocationToDefectRelationListService.getListGridColumns(this.vari[0]), 
            this.codeMaintenanceListComponent.navToTab.bind(this.codeMaintenanceListComponent));
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}
