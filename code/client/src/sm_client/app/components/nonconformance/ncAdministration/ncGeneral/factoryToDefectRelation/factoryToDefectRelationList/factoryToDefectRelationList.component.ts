'use strict';
import { Component, OnDestroy, OnInit, Inject, ViewChild, AfterViewInit } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import DataService from '../../../../../../common/dataservice/dataService';
import { FactoryToDefectRelationListService } from './factoryToDefectRelationList.service';
import {FactoryToDefectRelationDomain, FactoryToDefectRelationDomainEventTypes} from '../factoryToDefectRelation.domain';
import {UIRouter} from '@uirouter/angular';
import MessageDialogBoxService from '../../../../../messageDialogBox/messageDialogBox.service';
import { GRID_CONTAINERS_GENERIC_NAMES } from '../../../../../../components/common/enums-angular';
import { GenericCodeMaintenanceUtils } from '../../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils';
import { CodeMaintenanceGridInfo } from '../../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceListComponent } from '../../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import { FactoryToDefectRelationCommonController } from '../factoryToDefectRelationCommon.controller';
import { NcGeneralContractDataDTO } from '../../../../../../common/dataservice/dto/NcGeneralContractDataDTO.model';
import { FactoryToDefectRelationService } from '../factoryToDefectRelation.service';

@Component({
	selector: 'factory-to-defect-relation-list',
	templateUrl: './factoryToDefectRelationList.html'
  })
export class FactoryToDefectRelationList extends FactoryToDefectRelationCommonController implements OnInit, OnDestroy, AfterViewInit {
    factoryToDefectRelationListService: FactoryToDefectRelationListService;
    domain: FactoryToDefectRelationDomain;
    dataService: DataService;
    vari: any[];
    gridInfo: CodeMaintenanceGridInfo<NcGeneralContractDataDTO> = {};
    messageDialogBoxService: MessageDialogBoxService;

    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;

    constructor(factoryToDefectRelationListService: FactoryToDefectRelationListService, dataService: DataService,
        factoryToDefectRelationDomain: FactoryToDefectRelationDomain, messageDialogBoxService: MessageDialogBoxService,
        uiRouter : UIRouter, tipSharedService: TipSharedService, factoryToDefectRelationService: FactoryToDefectRelationService) {
        super("factoryToDefectRelationList", factoryToDefectRelationService, dataService, messageDialogBoxService,
            uiRouter, factoryToDefectRelationDomain, tipSharedService);


        this.factoryToDefectRelationListService = factoryToDefectRelationListService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.gridInfo.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.FACTORY_TO_DEFECT_CODE_GRID_CONTAINER;
        this.gridInfo.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.FACTORY_TO_DEFECT_CODE_GRID_GENERIC_NAME;
        this.domain = factoryToDefectRelationDomain;
        this.dataService = dataService;
        this.vari = this.dataService.languageObject;
    }

    ngOnInit(): void {
        super.onInit();
    }
    
    ngAfterViewInit() {
        this.gridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<NcGeneralContractDataDTO, FactoryToDefectRelationDomainEventTypes>(this.gridInfo, this.dataService, this.domain,
            this.codeMaintenanceListComponent.changeSelectedRow.bind(this.codeMaintenanceListComponent),
            this.factoryToDefectRelationListService.getListGridColumns(this.vari[0]),
            this.codeMaintenanceListComponent.navToTab.bind(this.codeMaintenanceListComponent));
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}
