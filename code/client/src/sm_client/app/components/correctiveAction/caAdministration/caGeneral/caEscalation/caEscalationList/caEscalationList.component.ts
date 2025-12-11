'use strict';
import { Component, OnDestroy, OnInit, ViewChild, AfterViewInit, ChangeDetectionStrategy, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CaEscalationListService } from './caEscalationList.service';
import {CaEscalationDomain, CaEscalationDomainEventTypes} from '../caEscalation.domain';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import BaseComponentController from 'src/sm_client/app/components/baseComponent.controller';
import { CodeMaintenanceGridInfo } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceListComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import { GRID_CONTAINERS_GENERIC_NAMES } from 'src/sm_client/app/components/common/enums-angular';
import { GenericCodeMaintenanceUtils } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils';
import { Correct } from 'src/sm_client/app/common/dataservice/domain/correct.model';

@Component({
	selector: 'ca-escalation-list',
	templateUrl: './caEscalationList.html',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        CommonModule,
        FormsModule,
        GenericCodeMaintenanceListComponent
    ]
})
export class CaEscalationList extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    caEscalationListService: CaEscalationListService;
    domain = signal<CaEscalationDomain>(null);
    vari = signal<any[]>([]);
    gridInfo = signal<CodeMaintenanceGridInfo<Correct>>({});
    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;

    constructor(caEscalationListService: CaEscalationListService,
        caEscalationDomain: CaEscalationDomain,
        navigationService : NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("caEscalationList", tipSharedService.angularDataService, navigationService, caEscalationDomain, tipSharedService, router);

        this.caEscalationListService = caEscalationListService;
        const gridInfoObj: CodeMaintenanceGridInfo<Correct> = {
            gridContainer: GRID_CONTAINERS_GENERIC_NAMES.CA_ESCALATION_GRID_CONTAINER,
            gridGenericName: GRID_CONTAINERS_GENERIC_NAMES.CA_ESCALATION_LIST_GENERIC_NAME
        };
        this.gridInfo.set(gridInfoObj);

        this.domain.set(caEscalationDomain);
        this.angularDataService = tipSharedService.angularDataService;

        this.vari.set(this.angularDataService.languageObject);
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngAfterViewInit() {
        // This prepares and return all necessary info needed for the code maintenance grid, check the method for parameters and return infos.
        const preparedGridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<Correct, CaEscalationDomainEventTypes>(this.gridInfo(), this.angularDataService, this.domain(),
            this.codeMaintenanceListComponent.changeSelectedRow.bind(this.codeMaintenanceListComponent),
            this.caEscalationListService.getListGridColumns(this.vari()[0]),
            this.codeMaintenanceListComponent.navToTab.bind(this.codeMaintenanceListComponent));
        this.gridInfo.set(preparedGridInfo);
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}
