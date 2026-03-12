import { Component, OnDestroy, OnInit, viewChild, computed, ChangeDetectionStrategy } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { RskEscalationListService } from './rskEscalationList.service';
import {RskEscalationDomain, RskEscalationDomainEventTypes} from '../rskEscalation.domain';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { GRID_CONTAINERS_GENERIC_NAMES } from '../../../../../../components/common/enums-angular';
import { GenericCodeMaintenanceUtils } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils';
import { CodeMaintenanceGridInfo } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceListComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import BaseComponentController from '../../../../../baseComponent.controller';
import { RskRecord } from 'src/sm_client/app/common/dataservice/domain/rskRecord.model';
@Component({
	selector: 'rsk-escalation-list',
	templateUrl: './rskEscalationList.html',
    standalone: true,
    imports: [GenericCodeMaintenanceListComponent],
    changeDetection: ChangeDetectionStrategy.OnPush
  })
export class RskEscalationList extends BaseComponentController implements OnInit, OnDestroy {
    readonly codeMaintenanceListComponent = viewChild<GenericCodeMaintenanceListComponent>(GenericCodeMaintenanceListComponent);

    gridInfo = computed<CodeMaintenanceGridInfo<RskRecord>>(() => {
        const baseGridConfig = {
            gridContainer: GRID_CONTAINERS_GENERIC_NAMES.RSK_ESCALATION_GRID_CONTAINER,
            gridGenericName: GRID_CONTAINERS_GENERIC_NAMES.RSK_ESCALATION_GRID_GENERIC_NAME
        };

        const listComp = this.codeMaintenanceListComponent();
        const dataGrid = this.domain.dataGrid();

        // Guard: Check all dependencies before proceeding
        if (!listComp || !dataGrid) {
            return baseGridConfig;
        }

        // All dependencies ready - prepare full grid config
        return GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<RskRecord, RskEscalationDomainEventTypes>(
            baseGridConfig,
            this.angularDataService,
            this.domain,
            listComp.changeSelectedRow.bind(listComp),
            this.rskEscalationListService.getListGridColumns(this.lang()),
            listComp.navToTab.bind(listComp)
        );
    });

    constructor(
        readonly rskEscalationListService: RskEscalationListService,
        angularDataService: AngularDataService,
        readonly domain: RskEscalationDomain,
        navigationService: NavigationService,
        tipSharedService: TipSharedService,
        router: Router
    ) {
        super("rskEscalationList", angularDataService, navigationService, domain, tipSharedService, router);
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}
