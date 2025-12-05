'use strict';

import { Component, OnDestroy, OnInit, viewChild, AfterViewInit, ChangeDetectionStrategy, signal } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { PotentialAreasOfImpactListService } from './potentialAreasOfImpactList.service';
import {PotentialAreasOfImpactDomain, PotentialAreasOfImpactDomainEventTypes} from '../potentialAreasOfImpact.domain';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { GRID_CONTAINERS_GENERIC_NAMES } from '../../../../components/common/enums-angular';
import { GenericCodeMaintenanceUtils } from '../../genericCodeMaintenance/genericCodeMaintenance.utils';
import { CodeMaintenanceGridInfo } from '../../genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceListComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import BaseComponentController from '../../../baseComponent.controller';
import {RskPotAreaOfImpact} from "src/sm_client/app/common/dataservice/domain/rskPotAreaOfImpact.model";
@Component({
	selector: 'potential-areas-of-impact-list',
	templateUrl: './potentialAreasOfImpactList.html',
    standalone: true,
    imports: [GenericCodeMaintenanceListComponent],
    changeDetection: ChangeDetectionStrategy.OnPush
  })
export class PotentialAreasOfImpactList extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    gridInfoSignal = signal<CodeMaintenanceGridInfo<RskPotAreaOfImpact>>({});
    codeMaintenanceListComponent = viewChild(GenericCodeMaintenanceListComponent);

    constructor(readonly potentialAreasOfImpactListService: PotentialAreasOfImpactListService, 
        readonly angularDataService: AngularDataService, readonly domain: PotentialAreasOfImpactDomain, 
        readonly navigationService : NavigationService, readonly tipSharedService: TipSharedService, readonly router: Router) {
        super("potentialAreasOfImpactList", angularDataService, navigationService, domain, tipSharedService, router);
    }
    
    ngOnInit(): void {
        super.onInit();
        this.gridInfoSignal.update(info => ({
            ...info,
            gridContainer: GRID_CONTAINERS_GENERIC_NAMES.POTENTIAL_AREAS_OF_IMPACT_GRID_CONTAINER,
            gridGenericName: GRID_CONTAINERS_GENERIC_NAMES.POTENTIAL_AREAS_OF_IMPACT_GRID_GENERIC_NAME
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
            this.gridInfoSignal.set(GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<RskPotAreaOfImpact, PotentialAreasOfImpactDomainEventTypes>(this.gridInfoSignal(), this.angularDataService, this.domain,
                listComp.changeSelectedRow.bind(listComp),
                this.potentialAreasOfImpactListService.getListGridColumns(this.vari[0]),
                listComp.navToTab.bind(listComp)));
        }
    }
}
