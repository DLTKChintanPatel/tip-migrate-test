// LINT_TAG E16412611EF5A80FA1C8F6C87B3D2F9C849ACB810DA669242CCE0786D371FE1E
'use strict';

import { Component, OnDestroy, OnInit, Inject, ViewChild, AfterViewInit } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import DataService from '../../../../common/dataservice/dataService';
import { AuditObjectiveCommentsListService } from './auditObjectiveCommentsList.service';
import { AuditObjectiveCommentsDomain, AuditObjectiveCommentsDomainEventTypes } from '../auditObjectiveComments.domain';
import { UIRouter } from '@uirouter/angular';
import { GRID_CONTAINERS_GENERIC_NAMES } from '../../../../components/common/enums-angular';
import { GenericCodeMaintenanceUtils } from '../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils';
import { CodeMaintenanceGridInfo } from '../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceListComponent } from '../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import BaseComponentController from '../../../baseComponent.controller';
import { AmObjComments } from '../../../../common/dataservice/domain/amObjComments.model';

@Component({
    selector: 'audit-objective-comments-list',
    templateUrl: './auditObjectiveCommentsList.html'
})
export class AuditObjectiveCommentsList extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    auditObjectiveCommentsListService: AuditObjectiveCommentsListService;
    domain: AuditObjectiveCommentsDomain;
    dataService: DataService;
    vari: any[];
    gridInfo: CodeMaintenanceGridInfo<AmObjComments> = {};
    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;

    constructor(auditObjectiveCommentsListService: AuditObjectiveCommentsListService, dataService: DataService,
        auditObjectiveCommentsDomain: AuditObjectiveCommentsDomain,
        uiRouter: UIRouter, tipSharedService: TipSharedService) {
        super("auditObjectiveCommentsList", dataService, uiRouter, auditObjectiveCommentsDomain, tipSharedService);

        this.auditObjectiveCommentsListService = auditObjectiveCommentsListService;

        // Add your grid container and generic name.
        this.gridInfo.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.AUDIT_OBJECTIVE_COMMENTS_GRID_CONTAINER;
        this.gridInfo.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.AUDIT_OBJECTIVE_COMMENTS_GRID_GENERIC_NAME;

        this.domain = auditObjectiveCommentsDomain;
        this.dataService = dataService;

        this.vari = this.dataService.languageObject;
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngAfterViewInit() {
        // This prepares and return all necessary info needed for the code maintenance grid, check the method for parameters and return infos.
        this.gridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<AmObjComments, AuditObjectiveCommentsDomainEventTypes>(this.gridInfo, this.dataService, this.domain,
            this.codeMaintenanceListComponent.changeSelectedRow.bind(this.codeMaintenanceListComponent),
            this.auditObjectiveCommentsListService.getListGridColumns(this.vari[0]),
            this.codeMaintenanceListComponent.navToTab.bind(this.codeMaintenanceListComponent));
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}
