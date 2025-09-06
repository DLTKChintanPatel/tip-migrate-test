'use strict';
import { OnInit, OnDestroy, ViewChild, Component } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { Router } from '@angular/router';import { GRID_CONTAINERS_GENERIC_NAMES } from 'src/sm_client/app/components/common/enums-angular';
import { CodeMaintenanceGridInfo } from '../../genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceUtils } from '../../genericCodeMaintenance/genericCodeMaintenance.utils';
import { GenericCodeMaintenanceListComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import { ProgramToNotificationRelationDomain, ProgramToNotificationRelationDomainEventTypes } from '../programToNotificationRelation.domain';
import { ProgramToNotificationRelationService } from '../programToNotificationRelation.svc';
import { ProgramToNotificationRelationCommonController } from '../programToNotificationRelationCommon.controller';
import { ProgramToNotificationRelationListService } from './programToNotificationRelationList.svc';
import { GProgramCode } from 'src/sm_client/app/common/dataservice/domain/gProgramCode.model';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
@Component({
	selector:    'program-to-notification-relation-list',
	templateUrl: './programToNotificationRelationList.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent, GenericCodeMaintenanceListComponent]
})
export class ProgramToNotificationRelationListComponent extends ProgramToNotificationRelationCommonController implements OnInit, OnDestroy {
    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;
    programToNotificationRelationListService: ProgramToNotificationRelationListService;
    gridInfo: CodeMaintenanceGridInfo<GProgramCode> = {};
    
    constructor(programToNotificationRelationListService: ProgramToNotificationRelationListService, programToNotificationRelationDomain: ProgramToNotificationRelationDomain, programToNotificationRelationService: ProgramToNotificationRelationService, tipSharedService: TipSharedService, router: Router) {
        super('programToNotificationRelationList', programToNotificationRelationDomain, programToNotificationRelationService, tipSharedService, router);
        this.programToNotificationRelationListService = programToNotificationRelationListService;
    }

    ngOnInit(): void {
        super.onInit();
        this.gridInfo.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.PROGRAM_TO_NOTIFICATION_GROUP_GRID_CONTAINER;
        this.gridInfo.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.PROGRAM_TO_NOTIFICATION_GROUP_GRID_GENERIC_NAME;
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit() {
        this.gridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<GProgramCode, ProgramToNotificationRelationDomainEventTypes>(this.gridInfo, this.angularDataService, this.domain,
            this.codeMaintenanceListComponent.changeSelectedRow.bind(this.codeMaintenanceListComponent),
            this.programToNotificationRelationListService.getListGridColumns(this.vari[0]),
            this.codeMaintenanceListComponent.navToTab.bind(this.codeMaintenanceListComponent));
    }
}// Missing CommonModule export
