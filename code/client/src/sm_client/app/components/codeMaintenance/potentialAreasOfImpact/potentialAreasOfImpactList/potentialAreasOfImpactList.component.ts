'use strict';

import { Component, OnDestroy, OnInit, viewChild, ChangeDetectionStrategy, computed, Signal } from '@angular/core';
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
export class PotentialAreasOfImpactList extends BaseComponentController implements OnInit, OnDestroy {
    codeMaintenanceListComponent = viewChild(GenericCodeMaintenanceListComponent);
    
    gridInfo = computed<CodeMaintenanceGridInfo<RskPotAreaOfImpact>>(() => {
        const baseGridConfig = {
            gridContainer: GRID_CONTAINERS_GENERIC_NAMES.POTENTIAL_AREAS_OF_IMPACT_GRID_CONTAINER,
            gridGenericName: GRID_CONTAINERS_GENERIC_NAMES.POTENTIAL_AREAS_OF_IMPACT_GRID_GENERIC_NAME
        };

        const listComp = this.codeMaintenanceListComponent();
        const dataGrid = this.domain.dataGrid();

        if (!listComp || !dataGrid) {
            return baseGridConfig;
        }

        return GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<RskPotAreaOfImpact, PotentialAreasOfImpactDomainEventTypes>(
            baseGridConfig,
            this.angularDataService,
            this.domain,
            listComp.changeSelectedRow.bind(listComp),
            this.potentialAreasOfImpactListService.getListGridColumns(this.lang()),
            listComp.navToTab.bind(listComp)
        );
    });

    constructor(readonly potentialAreasOfImpactListService: PotentialAreasOfImpactListService,
        readonly angularDataService: AngularDataService, readonly domain: PotentialAreasOfImpactDomain,
        readonly navigationService : NavigationService, readonly tipSharedService: TipSharedService, readonly router: Router) {
        super("potentialAreasOfImpactList", angularDataService, navigationService, domain, tipSharedService, router);
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}
