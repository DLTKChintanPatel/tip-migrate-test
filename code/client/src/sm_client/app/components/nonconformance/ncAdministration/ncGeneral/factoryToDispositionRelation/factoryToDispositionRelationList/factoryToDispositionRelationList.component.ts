// LINT_TAG 66E769F4436E29C88DA7D83234A0204FFC73CEF1D4C323C6ECC6F86191CD292
'use strict';
import { Component, OnInit, OnDestroy, ViewChild, AfterViewInit } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { GRID_CONTAINERS_GENERIC_NAMES } from '../../../../../../components/common/enums-angular';
import { FactoryToDispositionRelationCommonController } from '../factoryToDispositionRelationCommon.controller';
import { FactoryToDispositionRelationListService } from './factoryToDispositionRelationList.svc';
import { FactoryToDispositionRelationDomain, FactoryToDispositionRelationDomainEventTypes} from '../factoryToDispositionRelation.domain';
import { CodeMaintenanceGridInfo } from 'src/sm_client/app/components/codeMaintenance/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceListComponent } from 'src/sm_client/app/components/codeMaintenance/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import { GenericCodeMaintenanceUtils } from 'src/sm_client/app/components/codeMaintenance/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils';
import { NcGeneralFactoryDataDTO } from 'src/sm_client/app/common/dataservice/dto/ncGeneralFactoryDataDTO.model';
import { FactoryToDispositionRelationService } from '../factoryToDispositionRelation.svc';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/codeMaintenance/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipCodeMaintenanceModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceListModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenanceList/tipCodeMaintenanceList.module';

@Component({
	selector: 'factory-to-disposition-relation-list',
	templateUrl: './factoryToDispositionRelationList.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceListComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceListModule
    ],
    
})

export class FactoryToDispositionRelationList extends FactoryToDispositionRelationCommonController implements OnInit, OnDestroy, AfterViewInit {
    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;
    factoryToDispositionRelationListService: FactoryToDispositionRelationListService;
    domain: FactoryToDispositionRelationDomain;
    gridInfo: CodeMaintenanceGridInfo<NcGeneralFactoryDataDTO> = {};

    constructor(factoryToDispositionRelationListService: FactoryToDispositionRelationListService, factoryToDispositionRelationDomain: FactoryToDispositionRelationDomain, factoryToDispositionRelationService: FactoryToDispositionRelationService, tipSharedService: TipSharedService) {
        super('factoryToDispositionRelationList', factoryToDispositionRelationDomain, factoryToDispositionRelationService, tipSharedService);
        this.domain = factoryToDispositionRelationDomain;
        this.factoryToDispositionRelationListService = factoryToDispositionRelationListService;
    }

    ngOnInit(): void {
        super.onInit();
        this.gridInfo.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.FACTORY_TO_DISPOSITION_GRID_CONTAINER;
        this.gridInfo.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.FACTORY_TO_DISPOSITION_GRID_GENERIC_NAME;
    }

    ngAfterViewInit() {
        this.gridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<NcGeneralFactoryDataDTO, FactoryToDispositionRelationDomainEventTypes>(this.gridInfo, this.angularDataService, this.domain,
            this.codeMaintenanceListComponent.changeSelectedRow.bind(this.codeMaintenanceListComponent),
            this.factoryToDispositionRelationListService.getListGridColumns(this.vari[0]),
            this.codeMaintenanceListComponent.navToTab.bind(this.codeMaintenanceListComponent));
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}// Missing CommonModule export
