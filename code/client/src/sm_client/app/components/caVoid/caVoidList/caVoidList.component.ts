'use strict';

import { ChangeDetectionStrategy, ChangeDetectorRef, Component, OnDestroy, OnInit, viewChild, AfterViewInit, signal } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { CaVoidListService } from './caVoidList.service';
import {CaVoidDomain, CaVoidDomainEventTypes} from '../caVoid.domain';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { GRID_CONTAINERS_GENERIC_NAMES } from '../../../components/common/enums-angular';
import { GenericCodeMaintenanceUtils } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils';
import { CodeMaintenanceGridInfo } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceListComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import BaseComponentController from '../../baseComponent.controller';
import { TempEmptyModel } from 'src/sm_client/app/common/dataservice/domain/tempEmptyModel.model';
@Component({
	selector: 'ca-void-list',
	templateUrl: './caVoidList.html',
    standalone: true,
    imports: [
        GenericCodeMaintenanceListComponent
    ],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class CaVoidList extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    caVoidListService: CaVoidListService;
    domain = signal<CaVoidDomain>(null);
    angularDataService: AngularDataService;
    gridInfo = signal<CodeMaintenanceGridInfo<TempEmptyModel>>({});
    codeMaintenanceListComponent = viewChild(GenericCodeMaintenanceListComponent);

    constructor(caVoidListService: CaVoidListService, angularDataService: AngularDataService,
        caVoidDomain: CaVoidDomain,
        navigationService : NavigationService, tipSharedService: TipSharedService, router: Router, private cdr: ChangeDetectorRef) {
        super("caVoidList", angularDataService, navigationService, caVoidDomain, tipSharedService, router);

        this.caVoidListService = caVoidListService;

        // Add your grid container and generic name.
        const gridInfoObj = {
            gridContainer: GRID_CONTAINERS_GENERIC_NAMES.CA_VOID_GRID_CONTAINER,
            gridGenericName: GRID_CONTAINERS_GENERIC_NAMES.CA_VOID_GRID_GENERIC_NAME
        };
        this.gridInfo.set(gridInfoObj);

        this.domain.set(caVoidDomain);
        this.angularDataService = angularDataService;
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngAfterViewInit() {
        // This prepares and return all necessary info needed for the code maintenance grid, check the method for parameters and return infos.
        const listComponent = this.codeMaintenanceListComponent();
        if (listComponent) {
            const updatedGridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<TempEmptyModel, CaVoidDomainEventTypes>(this.gridInfo(), this.angularDataService, this.domain(),
                listComponent.changeSelectedRow.bind(listComponent),
                this.caVoidListService.getListGridColumns(this.lang()),
                listComponent.navToTab.bind(listComponent));
            this.gridInfo.set(updatedGridInfo);
            this.cdr.markForCheck();
        }
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}
