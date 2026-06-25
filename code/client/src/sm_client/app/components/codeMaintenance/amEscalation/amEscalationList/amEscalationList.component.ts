'use strict';

import { Component, OnDestroy, OnInit, ViewChild, AfterViewInit, signal } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { AmEscalationListService } from './amEscalationList.service';
import {AmEscalationDomain, AmEscalationDomainEventTypes} from '../amEscalation.domain';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { DOMAIN_EVENT_TYPES, GRID_CONTAINERS_GENERIC_NAMES } from '../../../../components/common/enums-angular';
import { GenericCodeMaintenanceUtils } from '../../genericCodeMaintenance/genericCodeMaintenance.utils';
import { CodeMaintenanceGridInfo } from '../../genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceListComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import BaseComponentController from '../../../baseComponent.controller';
import { AmEscalationDTO } from 'src/sm_client/app/common/dataservice/dto/amEscalationDTO.model';
import { AmEscalationQuery } from '../amEscalationQuery/amEscalationQuery.component';
@Component({
	selector: 'am-escalation-list',
	templateUrl: './amEscalationList.html',
    standalone: true,
    imports: [GenericCodeMaintenanceListComponent, AmEscalationQuery]
  })
export class AmEscalationList extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    amEscalationListService: AmEscalationListService;
    domain: AmEscalationDomain;
    angularDataService: AngularDataService;
    gridInfo: CodeMaintenanceGridInfo<AmEscalationDTO> = {};
    refreshDataSource = signal<number>(0);
    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;

    constructor(amEscalationListService: AmEscalationListService, angularDataService: AngularDataService,
        amEscalationDomain: AmEscalationDomain, 
        navigationService : NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("amEscalationList", angularDataService, navigationService, amEscalationDomain, tipSharedService, router);

        this.amEscalationListService = amEscalationListService;

        // Add your grid container and generic name.
        this.gridInfo.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.AM_ESCALATION_GRID_CONTAINER;
        this.gridInfo.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.AM_ESCALATION_GRID_GENERIC_NAME;

        this.domain = amEscalationDomain;
        this.angularDataService = angularDataService;
    }
    
    ngOnInit(): void {
        super.onInit();
        this.subscribeToEventQueueService(this.domain as any, DOMAIN_EVENT_TYPES.RECORD_CHANGED,
            () => this.refreshDataSource.update(v => v + 1));
    }
    
    ngAfterViewInit() {
        // This prepares and return all necessary info needed for the code maintenance grid, check the method for parameters and return infos.
        this.gridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<AmEscalationDTO, AmEscalationDomainEventTypes>(this.gridInfo, this.angularDataService, this.domain,
            this.codeMaintenanceListComponent.changeSelectedRow.bind(this.codeMaintenanceListComponent), 
            this.amEscalationListService.getListGridColumns(this.lang()), 
            this.codeMaintenanceListComponent.navToTab.bind(this.codeMaintenanceListComponent));
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

}
