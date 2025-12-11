'use strict';

import { Component, OnDestroy, OnInit, viewChild, AfterViewInit, ChangeDetectionStrategy, signal } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { RepairListService } from './repairList.service';
import {RepairDomain, RepairDomainEventTypes} from '../repair.domain';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { GRID_CONTAINERS_GENERIC_NAMES } from '../../../../components/common/enums-angular';
import { GenericCodeMaintenanceUtils } from '../../genericCodeMaintenance/genericCodeMaintenance.utils';
import { CodeMaintenanceGridInfo } from '../../genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceListComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import BaseComponentController from '../../../baseComponent.controller';
import { GtRepairCdResponseDTO } from 'src/sm_client/app/common/dataservice/dto/gtRepairCdResponseDTO.model';
@Component({
	selector: 'repair-list',
	templateUrl: './repairList.html',
    standalone: true,
    imports: [
        GenericCodeMaintenanceListComponent
    ],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class RepairList extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    gridInfoSignal = signal<CodeMaintenanceGridInfo<GtRepairCdResponseDTO>>({});
    codeMaintenanceListComponent = viewChild(GenericCodeMaintenanceListComponent);

    constructor(readonly repairListService: RepairListService, readonly angularDataService: AngularDataService,
        readonly domain: RepairDomain, readonly navigationService : NavigationService,
        readonly tipSharedService: TipSharedService, readonly router: Router) {
        super("repairList", angularDataService, navigationService, domain, tipSharedService, router);
    }

    ngOnInit(): void {
        super.onInit();
        this.gridInfoSignal.update(info => ({
            ...info,
            gridContainer: GRID_CONTAINERS_GENERIC_NAMES.REPAIR_GRID_CONTAINER,
            gridGenericName: GRID_CONTAINERS_GENERIC_NAMES.REPAIR_GRID_GENERIC_NAME
        }));
        this.subscribeToEventQueueService(this.appDomain, 'UPDATE_LANG', () => {
            this.vari = this.angularDataService.returnLanguage();
            this.prepareGridInfo();
        });
    }

    ngAfterViewInit() {
        this.prepareGridInfo();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    prepareGridInfo(): void {
        const listComp = this.codeMaintenanceListComponent();
        if (listComp) {
            this.gridInfoSignal.set(GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<GtRepairCdResponseDTO, RepairDomainEventTypes>(this.gridInfoSignal(), this.angularDataService, this.domain,
                listComp.changeSelectedRow.bind(listComp),
                this.repairListService.getListGridColumns(this.vari[0]),
                listComp.navToTab.bind(listComp)));
        }
    }
}
