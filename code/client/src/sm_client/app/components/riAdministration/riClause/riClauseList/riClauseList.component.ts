'use strict';

import { Component, OnDestroy, OnInit, viewChild, AfterViewInit, ChangeDetectionStrategy, signal, ChangeDetectorRef } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { RiClauseListService } from './riClauseList.service';
import {RiClauseDomain, RiClauseDomainEventTypes} from '../riClause.domain';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { GRID_CONTAINERS_GENERIC_NAMES } from '../../../../components/common/enums-angular';
import BaseComponentController from '../../../baseComponent.controller';
import {GClauseCode} from "src/sm_client/app/common/dataservice/domain/gClauseCode.model";
import {TipSharedService} from "../../../../sharedTools/tipSharedService.service";
import {GenericCodeMaintenanceUtils} from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils";
import {CodeMaintenanceGridInfo} from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types";
import {GenericCodeMaintenanceListComponent} from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component";
import { CommonModule } from '@angular/common';
@Component({
	selector: 'ri-clause-list',
	templateUrl: './riClauseList.html',
    standalone: true,
    imports: [
        CommonModule,
        GenericCodeMaintenanceListComponent
    ],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class RiClauseList extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    riClauseListService: RiClauseListService;
    domain: RiClauseDomain;
    angularDataService: AngularDataService;
    vari: any[];
    gridInfoSignal = signal<CodeMaintenanceGridInfo<GClauseCode>>({});
    codeMaintenanceListComponent = viewChild(GenericCodeMaintenanceListComponent);

    constructor(riClauseListService: RiClauseListService, angularDataService: AngularDataService,
        riClauseDomain: RiClauseDomain,
        navigationService : NavigationService, tipSharedService: TipSharedService, router: Router,
        private cdr: ChangeDetectorRef) {
        super("riClauseList", angularDataService, navigationService, riClauseDomain, tipSharedService, router);

        this.riClauseListService = riClauseListService;

        this.domain = riClauseDomain;
        this.angularDataService = angularDataService;

        this.vari = this.angularDataService.languageObject;
    }
    
    ngOnInit(): void {
        super.onInit();
        this.gridInfoSignal.update(info => ({
            ...info,
            gridContainer: GRID_CONTAINERS_GENERIC_NAMES.RI_CLAUSE_GRID_CONTAINER,
            gridGenericName: GRID_CONTAINERS_GENERIC_NAMES.RI_CLAUSE_GRID_GENERIC_NAME
        }));
        this.subscribeToEventQueueService(this.appDomain, 'UPDATE_LANG', () => {
            this.vari = this.angularDataService.returnLanguage();
            this.prepareGridInfo();
        });
    }

    ngAfterViewInit() {
        this.prepareGridInfo();
    }

    prepareGridInfo(): void {
        const listComp = this.codeMaintenanceListComponent();
        if (listComp) {
            this.gridInfoSignal.set(GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<GClauseCode, RiClauseDomainEventTypes>(
                this.gridInfoSignal(), this.angularDataService, this.domain,
                listComp.changeSelectedRow.bind(listComp),
                this.riClauseListService.getListGridColumns(this.vari[0]),
                listComp.navToTab.bind(listComp)));
            this.cdr.markForCheck();
        }
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}
