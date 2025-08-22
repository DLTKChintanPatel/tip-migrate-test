'use strict';
import { Component, OnDestroy, OnInit, Inject, ViewChild, AfterViewInit } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { FactoryToDefectRelationListService } from './factoryToDefectRelationList.service';
import {FactoryToDefectRelationDomain, FactoryToDefectRelationDomainEventTypes} from '../factoryToDefectRelation.domain';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import MessageDialogBoxService from '../../../../../messageDialogBox/messageDialogBox.service';
import { GRID_CONTAINERS_GENERIC_NAMES } from '../../../../../../components/common/enums-angular';
import { GenericCodeMaintenanceUtils } from 'src/sm_client/app/components/codeMaintenance/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils';
import { CodeMaintenanceGridInfo } from 'src/sm_client/app/components/codeMaintenance/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceListComponent } from 'src/sm_client/app/components/codeMaintenance/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import { FactoryToDefectRelationCommonController } from '../factoryToDefectRelationCommon.controller';
import { FactoryToDefectRelationService } from '../factoryToDefectRelation.service';
import { NcGeneralFactoryDataDTO } from 'src/sm_client/app/common/dataservice/dto/ncGeneralFactoryDataDTO.model';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/codeMaintenance/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipCodeMaintenanceModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceListModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenanceList/tipCodeMaintenanceList.module';

@Component({
	selector: 'factory-to-defect-relation-list',
	templateUrl: './factoryToDefectRelationList.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceListComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceListModule
    ],
    
  })
export class FactoryToDefectRelationList extends FactoryToDefectRelationCommonController implements OnInit, OnDestroy, AfterViewInit {
    factoryToDefectRelationListService: FactoryToDefectRelationListService;
    domain: FactoryToDefectRelationDomain;
    angularDataService: AngularDataService;
    vari: any[];
    gridInfo: CodeMaintenanceGridInfo<NcGeneralFactoryDataDTO> = {};
    messageDialogBoxService: MessageDialogBoxService;

    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;

    constructor(factoryToDefectRelationListService: FactoryToDefectRelationListService, angularDataService: AngularDataService,
        factoryToDefectRelationDomain: FactoryToDefectRelationDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService, tipSharedService: TipSharedService, factoryToDefectRelationService: FactoryToDefectRelationService) {
        super("factoryToDefectRelationList", factoryToDefectRelationService, angularDataService, messageDialogBoxService,
            navigationService, factoryToDefectRelationDomain, tipSharedService);

        this.factoryToDefectRelationListService = factoryToDefectRelationListService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.gridInfo.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.FACTORY_TO_DEFECT_CODE_GRID_CONTAINER;
        this.gridInfo.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.FACTORY_TO_DEFECT_CODE_GRID_GENERIC_NAME;
        this.domain = factoryToDefectRelationDomain;
        this.angularDataService = angularDataService;
        this.vari = this.angularDataService.languageObject;
    }

    ngOnInit(): void {
        super.onInit();
    }
    
    ngAfterViewInit() {
        this.gridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<NcGeneralFactoryDataDTO, FactoryToDefectRelationDomainEventTypes>(this.gridInfo, this.angularDataService, this.domain,
            this.codeMaintenanceListComponent.changeSelectedRow.bind(this.codeMaintenanceListComponent),
            this.factoryToDefectRelationListService.getListGridColumns(this.vari[0]),
            this.codeMaintenanceListComponent.navToTab.bind(this.codeMaintenanceListComponent));
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}
