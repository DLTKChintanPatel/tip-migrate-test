'use strict';

import { Component, OnDestroy, OnInit, viewChild, AfterViewInit, ChangeDetectionStrategy, signal } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { StockroomListService } from './stockroomList.service';
import {StockroomDomain, StockroomDomainEventTypes} from '../stockroom.domain';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { GRID_CONTAINERS_GENERIC_NAMES } from '../../../../components/common/enums-angular';
import { GenericCodeMaintenanceUtils } from '../../genericCodeMaintenance/genericCodeMaintenance.utils';
import { CodeMaintenanceGridInfo } from '../../genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceListComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import BaseComponentController from '../../../baseComponent.controller';
import { GtStockRoomResponseDTO } from 'src/sm_client/app/common/dataservice/dto/gtStockRoomResponseDTO.model';
@Component({
	selector: 'stockroom-list',
	templateUrl: './stockroomList.html',
    standalone: true,
    imports: [
        GenericCodeMaintenanceListComponent
    ],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class StockroomList extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    gridInfoSignal = signal<CodeMaintenanceGridInfo<GtStockRoomResponseDTO>>({});
    codeMaintenanceListComponent = viewChild(GenericCodeMaintenanceListComponent);

    constructor(readonly stockroomListService: StockroomListService, readonly angularDataService: AngularDataService,
        readonly domain: StockroomDomain, readonly navigationService : NavigationService,
        readonly tipSharedService: TipSharedService, readonly router: Router) {
        super("stockroomList", angularDataService, navigationService, domain, tipSharedService, router);
    }

    ngOnInit(): void {
        super.onInit();
        this.gridInfoSignal.update(info => ({
            ...info,
            gridContainer: GRID_CONTAINERS_GENERIC_NAMES.STOCKROOM_GRID_CONTAINER,
            gridGenericName: GRID_CONTAINERS_GENERIC_NAMES.STOCKROOM_GRID_GENERIC_NAME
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
            this.gridInfoSignal.set(GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<GtStockRoomResponseDTO, StockroomDomainEventTypes>(this.gridInfoSignal(), this.angularDataService, this.domain,
                listComp.changeSelectedRow.bind(listComp),
                this.stockroomListService.getListGridColumns(this.vari[0]),
                listComp.navToTab.bind(listComp)));
        }
    }
}
