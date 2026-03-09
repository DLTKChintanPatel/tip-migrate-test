'use strict';
import { RiSpecificCriteriaCommonController } from '../riSpecificCriteriaCommon.controller';
import { Router } from '@angular/router';
import { Component, OnDestroy, OnInit, viewChild, signal, AfterViewInit, ChangeDetectionStrategy } from '@angular/core';
import { RiSpecificCriteriaUsageService } from './riSpecificCriteriaUsage.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { RiSpecificCriteriaDomain } from '../riSpecificCriteria.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {GRID_CONTAINERS_GENERIC_NAMES} from '../../../../components/common/enums-angular';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { RiCriteria } from 'src/sm_client/app/common/dataservice/domain/riCriteria.model';
import * as lodash from 'lodash';
import { RiCriteriaUsageListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/riCriteriaUsageListRequestDTO.model';
import { RiCriteriaUsageDTO } from 'src/sm_client/app/common/dataservice/dto/riCriteriaUsageDTO.model';
import { GenericCodeMaintenanceFormViewComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
@Component({
	selector: 'specific-criteria-usage',
	templateUrl: './riSpecificCriteriaUsage.html',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        GenericCodeMaintenanceFormViewComponent,
        GridComponent
    ]
})
export class RiSpecificCriteriaUsage extends RiSpecificCriteriaCommonController implements OnInit, OnDestroy, AfterViewInit {
    riSpecificCriteriaUsageService: RiSpecificCriteriaUsageService;
    domain: RiSpecificCriteriaDomain;
    messageDialogBoxService: MessageDialogBoxService;
    dataGrid = viewChild.required(GridComponent);
    riSpecificCriteriaUsageListGridConfig: TipGridConfig<any>;
    riSpecificCriteriaUsageGridHelper: GridHelper;
    riSpecificCriteriaUsageGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    riSpecificCriteriaUsageGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    riSpecificCriteriaUsage = signal<RiCriteriaUsageDTO[]>([]);

    constructor(riSpecificCriteriaUsageService: RiSpecificCriteriaUsageService, riSpecificCriteriaDomain: RiSpecificCriteriaDomain, tipSharedService: TipSharedService, router: Router) {
        super("riSpecificCriteriaUsage", riSpecificCriteriaDomain, tipSharedService, riSpecificCriteriaUsageService, router);
        
        this.riSpecificCriteriaUsageService = riSpecificCriteriaUsageService;
        this.domain = riSpecificCriteriaDomain;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.riSpecificCriteriaUsageGridContainer = GRID_CONTAINERS_GENERIC_NAMES.RI_SPECIFIC_CRITERIA_USAGE_LIST_GRID_CONTAINER;
        this.riSpecificCriteriaUsageGenericName = GRID_CONTAINERS_GENERIC_NAMES.RI_SPECIFIC_CRITERIA_USAGE_LIST_GENERIC_NAME;
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
    ngAfterViewInit() {
        this.riSpecificCriteriaUsageGridHelper = new GridHelper(this.angularDataService, this.riSpecificCriteriaUsageGridContainer,
            this.riSpecificCriteriaUsageGenericName, this.dataGrid().getGridInstance());
        this.riSpecificCriteriaUsageListGridConfig = this.getRiSpecificCriteriaUsageGridConfig();
        this.loadListData(this.domain.getCurrentSelectedRecord());
    }

    recordChanged(record: RiCriteria) {
        this.loadListData(record);
    }

    loadListData(record: RiCriteria) {
        let critRecordCopy = lodash.cloneDeep(record);
        if (critRecordCopy && critRecordCopy.critSn > 0) {
            let params: RiCriteriaUsageListRequestDTO = {
                businessUnit: critRecordCopy.businessUnit,
                critSn:       critRecordCopy.critSn,
                critCode:     critRecordCopy.critCode
            };
            this.riSpecificCriteriaUsageService.getRiCriteriaUsageList(params).subscribe(data =>{
                if (data.message) {
                    let warningMessage = this.lang()[data.message] ? this.lang()[data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.riSpecificCriteriaUsage.set(data.criteriaUsageList);
                }
            });
        }
    }

    getRiSpecificCriteriaUsageGridConfig () {
        let gridConfig = GridComponent.getGridDefaultConfig(this.riSpecificCriteriaUsageGridContainer);
        gridConfig.columns = this.riSpecificCriteriaUsageService.getRiSpecificCriteriaUsageGridColumns( this.lang() );
        gridConfig.editing = {
            mode:           'cell',
            allowUpdating:  false
        };
        gridConfig.stateStoring = this.riSpecificCriteriaUsageGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.riSpecificCriteriaUsageGridHelper.getToolBarConfig(gridConfig.columns)
        return gridConfig;
    }
}
