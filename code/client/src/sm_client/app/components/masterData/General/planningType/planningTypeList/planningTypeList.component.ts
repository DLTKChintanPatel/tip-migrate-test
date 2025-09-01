// LINT_TAG 8F75FFA31AC940BF2AD9B8256FEB6EFA5A503DEA0A99EFDBE83090B2922E5E39
'use strict';

import { Component, OnDestroy, OnInit, Inject, ViewChild, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { PlanningTypeDomain } from '../planningType.domain';
import MessageDialogBoxService from '../../../../messageDialogBox/messageDialogBox.service';
import {  GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import {gridDoubleClick} from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component'
import { NavigationService } from '../../../../../services/navigation.service';

import {GRID_CONTAINERS_GENERIC_NAMES} from '../../../../../components/common/enums-angular';
// TODO: Fix hlog import - import $log from "hlog";
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';

import { PlanningTypeCommonController } from '../planningTypeCommon.controller';
import { PlanningTypeListService } from './planningTypeList.service';
import { TipGridDataSource } from 'src/sm_client/app/components/tipBasicComponents/grid/gridDataSource.util';
import * as lodash from 'lodash';
@Component({
	selector: 'planning-type-list',
	templateUrl: './planningTypeList.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,        FormsModule
    ],  })

export class PlanningTypeList extends PlanningTypeCommonController implements OnInit, OnDestroy {
    planningTypeListService: PlanningTypeListService;
    planningTypeListGridContainer: string;
    planningTypeListGenericName: string;
    originalGridData: any[];
    originalGridDataSource: TipGridDataSource<any>;
    domain: PlanningTypeDomain;
    planningTypeListGridConfig: TipGridConfig<any>;
    planningTypeGridHelper: GridHelper;
    navigationService: NavigationService;
    vari: any[];
    @ViewChild(GridComponent) dataGrid: GridComponent;
    constructor(planningTypeListService: PlanningTypeListService, planningTypeDomain: PlanningTypeDomain, messageDialogBoxService: MessageDialogBoxService, navigationService: NavigationService, tipSharedService: TipSharedService, private router: Router) {
        super("planningTypeList", planningTypeListService, messageDialogBoxService,navigationService, planningTypeDomain, tipSharedService);
        this.planningTypeListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.PLANNING_TYPE_GRID_CONTAINER;
        this.planningTypeListGenericName = GRID_CONTAINERS_GENERIC_NAMES.PLANNING_TYPE_GRID_GENERIC_NAME;
        this.planningTypeListService = planningTypeListService;
        this.originalGridData = [];
        this.domain = planningTypeDomain;
        this.navigationService = navigationService;
        this.angularDataService = tipSharedService.angularDataService;
        this.vari = this.angularDataService.languageObject;
        this.setAccess();
    }
    ngOnDestroy(): void {
        super.onDestroy();
    }
    ngOnInit(): void {
        super.onInit();
        this.subscribeToEventQueueService(this.domain, "PLANNING_TYPE_RECORD_CHANGED", () => {
            this.changeSelectedRow();
        });
    }

    ngAfterViewInit() {
        this.domain.dataGrid = this.dataGrid;
        this.planningTypeGridHelper = new GridHelper(this.angularDataService, this.planningTypeListGridContainer, this.planningTypeListGenericName, this.dataGrid.getGridInstance());
        this.originalGridDataSource = new TipGridDataSource(
            this.domain.getOriginalGridData.bind(this.domain),
            this.domain.getOriginalGridDataResults.bind(this.domain),
            this.domain.getCurrentSelectedRecord.bind(this.domain),
            this.domain.getCurrentRecordIndex.bind(this.domain),
            this.domain.setOriginalGridDataResults.bind(this.domain),
            this.domain.setCurrentSelectedRecord.bind(this.domain),
            this.domain.setCurrentRecordIndex.bind(this.domain)
        )
        this.loadData();
    }

    loadData() {
        if (this.domain.originalGridData && this.domain.originalGridData.length > 0) {
            this.originalGridData = this.domain.originalGridData;
        } else {
            this.originalGridData = [];
            this.domain.originalGridData = [];
        }
        this.planningTypeListGridConfig = this.listGetGridConfig();
    }

    changeSelectedRow() {
        let dataGrid = this.domain.dataGrid.getGridInstance();
        dataGrid.selectRows(this.domain.currentSelectedRecord as any[], false);
        GridHelper.scrollToSelectedListRowAndPage(dataGrid,  this.domain.currentRecordIndex, this.domain.currentSelectedRecord);

    }

    listGetGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.planningTypeListGridContainer,true); //Load default config from Grid Component
        gridConfig.columns = this.planningTypeListService.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.height = 500;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            // TODO: Fix hlog usage - $log.info('onContentReady');
            e.component.beginUpdate();
            superOnContentReady(e);
            this.originalGridDataSource.initializeSelectionOnContentReady(e.component, {
                forceSelection: true, // to enforce at least one record is selected in the grid
                changeRecordSelection: this.changeSelectedRow.bind(this) // the method which is called to select record programmatically
            });
            this.originalGridDataSource.applyFilterAndSortingChanges(e.component, {
                changeRecordSelection: this.changeSelectedRow.bind(this)
            });
		// execute other operations if needed
            e.component.endUpdate();
		// After all the update, store the state for persistence
            this.originalGridDataSource.storeState(e.component, this.domain.setGridSetting.bind(this.domain));
        };

        gridConfig.onRowClick = (e) => {
            // TODO: Fix hlog usage - $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.router.navigate([this.navigationService.getRouteForState('app.masterdata.planningtype.planningtypeformview')]));
                } else {
                    this.domain.currentSelectedRecord = e.data;
                    this.domain.currentRecordIndex = this.domain.originalGridData.indexOf(e.data);
                    this.domain.deleteDisable = (lodash.get(this.domain, "currentSelectedRecord.businessUnit", "") != this.userData.businessUnit);
                }
            }
        };
        gridConfig.stateStoring = this.planningTypeGridHelper.initGridStateStoring(this.domain.getGridSetting());
        gridConfig.toolbar = this.planningTypeGridHelper.getToolBarConfig(gridConfig.columns);

        return gridConfig;
    }
}
