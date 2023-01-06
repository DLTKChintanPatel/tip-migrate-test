// LINT_TAG 66E769F4436E29C88DA7D83234A0204FFC73CEF1D4C323C6ECC6F86191CD292
'use strict';
import $log from 'hlog';
import { Component, OnInit, OnDestroy, ViewChild, AfterViewInit } from '@angular/core';
import DataService from '../../../../../../common/dataservice/dataService';
import { UIRouter } from '@uirouter/angular';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import MessageDialogBoxService from '../../../../../messageDialogBox/messageDialogBox.service';
import { GRID_CONTAINERS_GENERIC_NAMES } from '../../../../../../components/common/enums-angular';
import { FactoryToDispositionRelationCommonController } from '../factoryToDispositionRelationCommon.controller';
import { FactoryToDispositionRelationListService } from './factoryToDispositionRelationList.svc';
import { FactoryToDispositionRelationDomain, FactoryToDispositionRelationDomainEventTypes} from '../factoryToDispositionRelation.domain';
import { CodeMaintenanceGridInfo } from '../../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceListComponent } from '../../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import { GenericCodeMaintenanceUtils } from '../../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils';
import { NcGeneralFactoryDataDTO } from 'src/sm_client/app/common/dataservice/dto/ncGeneralFactoryDataDTO.model';
import { FactoryToDispositionRelationService } from '../factoryToDispositionRelation.svc';


@Component({
	selector: 'factory-to-disposition-relation-list',
	templateUrl: './factoryToDispositionRelationList.html'
})

export class FactoryToDispositionRelationList extends FactoryToDispositionRelationCommonController implements OnInit, OnDestroy, AfterViewInit {
    factoryToDispositionRelationListService: FactoryToDispositionRelationListService;
    dataService: DataService;
    domain: FactoryToDispositionRelationDomain;
    vari: any[];
    gridInfo: CodeMaintenanceGridInfo<NcGeneralFactoryDataDTO> = {};
    messageDialogBoxService: MessageDialogBoxService;

    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;

    constructor(factoryToDispositionRelationListService: FactoryToDispositionRelationListService, dataService: DataService, uiRouter: UIRouter, factoryToDispositionRelationDomain: FactoryToDispositionRelationDomain, factoryToDispositionRelationService: FactoryToDispositionRelationService, tipSharedService: TipSharedService, messageDialogBoxService: MessageDialogBoxService) {
        super('factoryToDispositionRelationList', factoryToDispositionRelationService, dataService, uiRouter, factoryToDispositionRelationDomain, tipSharedService, messageDialogBoxService);
        this.dataService = dataService;
        this.domain = factoryToDispositionRelationDomain;
        this.factoryToDispositionRelationListService = factoryToDispositionRelationListService;
        this.gridInfo.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.FACTORY_TO_DISPOSITION_GRID_CONTAINER;
        this.gridInfo.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.FACTORY_TO_DISPOSITION_GRID_GENERIC_NAME;
        this.vari = this.dataService.languageObject;
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngAfterViewInit() {
        this.gridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<NcGeneralFactoryDataDTO, FactoryToDispositionRelationDomainEventTypes>(this.gridInfo, this.dataService, this.domain,
            this.codeMaintenanceListComponent.changeSelectedRow.bind(this.codeMaintenanceListComponent),
            this.factoryToDispositionRelationListService.getListGridColumns(this.vari[0]),
            this.codeMaintenanceListComponent.navToTab.bind(this.codeMaintenanceListComponent));
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}