// LINT_TAG E16412611EF5A80FA1C8F6C87B3D2F9C849ACB810DA669242CCE0786D371FE1E
'use strict';

import { Component, OnDestroy, OnInit, Inject, ViewChild, AfterViewInit } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { ApqEscalationListService } from './apqEscalationList.service';
import {ApqEscalationDomain, ApqEscalationDomainEventTypes} from '../apqEscalation.domain';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { GRID_CONTAINERS_GENERIC_NAMES } from '../../../../components/common/enums-angular';
import { GenericCodeMaintenanceUtils } from '../../genericCodeMaintenance/genericCodeMaintenance.utils';
import { CodeMaintenanceGridInfo } from '../../genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceListComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import BaseComponentController from '../../../baseComponent.controller';
import { ApqRecord } from 'src/sm_client/app/common/dataservice/domain/ApqRecord.model';
import { gridDoubleClick } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { GenericCodeMaintenanceComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipCodeMaintenanceModule } from '../../tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceListModule } from '../../tipCodeMaintenanceList/tipCodeMaintenanceList.module';

@Component({
	selector: 'apq-escalation-list',
	templateUrl: './apqEscalationList.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceListComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceListModule
    ]
  })
export class ApqEscalationList extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    apqEscalationListService: ApqEscalationListService;
    domain: ApqEscalationDomain;
    angularDataService: AngularDataService;
    vari: any[];
    gridInfo: CodeMaintenanceGridInfo<ApqRecord> = {};
    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;

    constructor(apqEscalationListService: ApqEscalationListService, angularDataService: AngularDataService,
        apqEscalationDomain: ApqEscalationDomain, 
        navigationService : NavigationService, tipSharedService: TipSharedService) {
        super("apqEscalationList", angularDataService, navigationService, apqEscalationDomain, tipSharedService);

        this.apqEscalationListService = apqEscalationListService;

        // Add your grid container and generic name.
        this.gridInfo.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.APQ_ESCALATION_GRID_CONTAINER;
        this.gridInfo.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.APQ_ESCALATION_GRID_GENERIC_NAME;

        this.domain = apqEscalationDomain;
        this.angularDataService = angularDataService;

        this.vari = this.angularDataService.languageObject;
    }
    
    ngOnInit(): void {
        super.onInit();
    }
    
    ngAfterViewInit() {
        // This prepares and return all necessary info needed for the code maintenance grid, check the method for parameters and return infos.
        this.gridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<ApqRecord, ApqEscalationDomainEventTypes>(this.gridInfo, this.angularDataService, this.domain,
            this.codeMaintenanceListComponent.changeSelectedRow.bind(this.codeMaintenanceListComponent), 
            this.apqEscalationListService.getListGridColumns(this.vari[0]), 
            this.codeMaintenanceListComponent.navToTab.bind(this.codeMaintenanceListComponent));

        this.gridInfo.gridConfig.onRowClick = (e) => {
                if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                    if (gridDoubleClick(e)) {
                        this.domain.clearFlags();
                        this.codeMaintenanceListComponent.navToTab("result");
                    } else {
                        this.domain.setCurrentSelectedRecord(e.data);
                        this.domain.setCurrentRecordIndex(this.domain.getCurrentGridResults().indexOf(e.data));
                        this.codeMaintenanceListComponent.changeSelectedRow();
                    }
                }
            };
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}
