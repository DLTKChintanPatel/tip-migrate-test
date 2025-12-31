import { Component, OnDestroy, OnInit, viewChild, computed, ChangeDetectionStrategy } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { RskVoidListService } from './rskVoidList.service';
import {RskVoidDomain, RskVoidDomainEventTypes} from '../rskVoid.domain';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { GRID_CONTAINERS_GENERIC_NAMES } from '../../../../components/common/enums-angular';
import { GenericCodeMaintenanceUtils } from '../../genericCodeMaintenance/genericCodeMaintenance.utils';
import { CodeMaintenanceGridInfo } from '../../genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceListComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import BaseComponentController from '../../../baseComponent.controller';
import { RskVoidDTO } from 'src/sm_client/app/common/dataservice/dto/rskVoidDTO.model';
@Component({
	selector: 'rsk-void-list',
	templateUrl: './rskVoidList.html',
    standalone: true,
    imports: [GenericCodeMaintenanceListComponent],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class RskVoidList extends BaseComponentController implements OnInit, OnDestroy {
    readonly codeMaintenanceListComponent = viewChild<GenericCodeMaintenanceListComponent>(GenericCodeMaintenanceListComponent);

    readonly gridInfo = computed(() => {
        const baseGridConfig: CodeMaintenanceGridInfo<RskVoidDTO> = {
            gridContainer: GRID_CONTAINERS_GENERIC_NAMES.RSK_VOID_LIST_GRID_CONTAINER,
            gridGenericName: GRID_CONTAINERS_GENERIC_NAMES.RSK_VOID_LIST_GENERIC_NAME
        };

        const listComp = this.codeMaintenanceListComponent();
        const dataGrid = this.domain.dataGrid();

        // Guard: Check all dependencies before proceeding
        if (!listComp || !dataGrid) {
            return baseGridConfig;
        }

        // All dependencies ready - prepare full grid config
        return GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<RskVoidDTO, RskVoidDomainEventTypes>(
            baseGridConfig,
            this.angularDataService,
            this.domain,
            listComp.changeSelectedRow.bind(listComp),
            this.rskVoidListService.getListGridColumns(this.lang()),
            listComp.navToTab.bind(listComp)
        );
    });

    constructor(
        readonly rskVoidListService: RskVoidListService,
        readonly angularDataService: AngularDataService,
        readonly domain: RskVoidDomain,
        navigationService: NavigationService,
        tipSharedService: TipSharedService,
        router: Router
    ) {
        super("rskVoidList", angularDataService, navigationService, domain, tipSharedService, router);
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}
