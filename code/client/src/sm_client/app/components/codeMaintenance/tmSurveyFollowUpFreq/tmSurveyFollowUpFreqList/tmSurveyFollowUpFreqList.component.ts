'use strict';

import { Component, OnDestroy, OnInit, Inject, ViewChild, AfterViewInit } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TmSurveyFollowUpFreqListService } from './tmSurveyFollowUpFreqList.service';
import {TmSurveyFollowUpFreqDomain, TmSurveyFollowUpFreqDomainEventTypes} from '../tmSurveyFollowUpFreq.domain';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { GRID_CONTAINERS_GENERIC_NAMES } from '../../../../components/common/enums-angular';
import { GenericCodeMaintenanceUtils } from '../../genericCodeMaintenance/genericCodeMaintenance.utils';
import { CodeMaintenanceGridInfo } from '../../genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceListComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import BaseComponentController from '../../../baseComponent.controller';
import { TempEmptyModel } from 'src/sm_client/app/common/dataservice/domain/tempEmptyModel.model';
import { TmSurveyFreq } from 'src/sm_client/app/common/dataservice/domain/tmSurveyFreq.model';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
@Component({
	selector: 'tm-survey-follow-up-freq-list',
	templateUrl: './tmSurveyFollowUpFreqList.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent, GenericCodeMaintenanceListComponent]
  })
export class TmSurveyFollowUpFreqList extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    tmSurveyFollowUpFreqListService: TmSurveyFollowUpFreqListService;
    domain: TmSurveyFollowUpFreqDomain;
    angularDataService: AngularDataService;
    vari: any[];
    gridInfo: CodeMaintenanceGridInfo<TempEmptyModel> = {};
    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;

    constructor(tmSurveyFollowUpFreqListService: TmSurveyFollowUpFreqListService, angularDataService: AngularDataService,
        tmSurveyFollowUpFreqDomain: TmSurveyFollowUpFreqDomain, 
        navigationService : NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("tmSurveyFollowUpFreqList", angularDataService, navigationService, tmSurveyFollowUpFreqDomain, tipSharedService, router);

        this.tmSurveyFollowUpFreqListService = tmSurveyFollowUpFreqListService;

        // Add your grid container and generic name.
        this.gridInfo.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.TM_SURVEY_FOLLOW_UP_FREQ_GRID_CONTAINER;
        this.gridInfo.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.TM_SURVEY_FOLLOW_UP_FREQ_GRID_GENERIC_NAME;

        this.domain = tmSurveyFollowUpFreqDomain;
        this.angularDataService = angularDataService;

        this.vari = this.angularDataService.languageObject;
    }
    
    ngOnInit(): void {
        super.onInit();
    }
    
    ngAfterViewInit() {
        this.gridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<TmSurveyFreq, TmSurveyFollowUpFreqDomainEventTypes>(this.gridInfo, this.angularDataService, this.domain,
            this.codeMaintenanceListComponent.changeSelectedRow.bind(this.codeMaintenanceListComponent), 
            this.tmSurveyFollowUpFreqListService.getListGridColumns(this.vari[0]), 
            this.codeMaintenanceListComponent.navToTab.bind(this.codeMaintenanceListComponent));
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}
