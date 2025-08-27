// LINT_TAG F263C15C51EE38DB431095E584AE77633354EEAA3E4E523EB1DD735969E3DAEF
'use strict';

import { Component, OnDestroy, OnInit, Inject, ViewChild} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TmJobTypeDomain } from '../tmJobType.domain';
import MessageDialogBoxService from '../../../../../messageDialogBox/messageDialogBox.service';
import {  GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import {gridDoubleClick} from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component'
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import {GRID_CONTAINERS_GENERIC_NAMES} from 'src/sm_client/app/components/common/enums-angular';
// TODO: Fix hlog import - import $log from "hlog";
import { TipGridColumn, TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';

import { TmJobTypeCommonController } from '../tmJobTypeCommon.controller';
import { TmJobTypeListService } from './tmJobTypeList.sevice';
import { TipGridDataSource } from 'src/sm_client/app/components/tipBasicComponents/grid/gridDataSource.util';
import * as lodash from 'lodash';

@Component({
	selector: 'tm-job-type-list',
	templateUrl: './tmJobTypeList.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,        FormsModule
    ],    
  })
  export class TmJobTypeList extends TmJobTypeCommonController implements OnInit, OnDestroy {
    tmJobTypeListService: TmJobTypeListService;
    tmJobTypeListGridContainer: string;
    tmJobTypeListGenericName: string;
    originalGridData: any[];
    originalGridDataSource: TipGridDataSource<any>;
    domain: TmJobTypeDomain;
    tmJobTypeListGridConfig: TipGridConfig<any>;
    tmJobTypeGridHelper: GridHelper;
    navigationService: NavigationService;
    vari: any[];
    @ViewChild(GridComponent) dataGrid: GridComponent;
    constructor(tmJobTypeListService: TmJobTypeListService,
        tmJobTypeDomain: TmJobTypeDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService : NavigationService, tipSharedService: TipSharedService) {
            super("tmJobTypeList", tmJobTypeListService, messageDialogBoxService,navigationService, tmJobTypeDomain, tipSharedService);
            this.tmJobTypeListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.TM_JOB_TYPE_LIST_GRID_CONTAINER;
            this.tmJobTypeListGenericName = GRID_CONTAINERS_GENERIC_NAMES.TM_JOB_TYPE_LIST_GRID_GENERIC_NAME;
            this.tmJobTypeListService = tmJobTypeListService;
            this.originalGridData = [];
            this.domain = tmJobTypeDomain;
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
        this.subscribeToEventQueueService(this.tipSharedService.appDomain, 'LANGUAGE_READY', () => {
            this.vari = this.angularDataService.returnLanguage();
            this.tmJobTypeListGridConfig = this.listGetGridConfig();
        });
        this.subscribeToEventQueueService(this.domain, "RECORD_CHANGED", () => {
            this.changeSelectedRow();
        });
        this.subscribeToEventQueueService(this.domain, "DELETE_DATA", () => {
            this.changeSelectedRow();
        });
    }

    ngAfterViewInit() {
        this.domain.dataGrid = this.dataGrid;
        this.tmJobTypeGridHelper = new GridHelper(this.angularDataService, this.tmJobTypeListGridContainer, this.tmJobTypeListGenericName, this.dataGrid.getGridInstance());
        this.originalGridDataSource = new TipGridDataSource(
            this.domain.getOriginalGridData.bind(this.domain),
            this.domain.getCurrentGridResults.bind(this.domain),
            this.domain.getCurrentSelectedRecord.bind(this.domain),
            this.domain.getCurrentRecordIndex.bind(this.domain),
            this.domain.setCurrentGridResults.bind(this.domain),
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
        this.tmJobTypeListGridConfig = this.listGetGridConfig();
    }

    listGetGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.tmJobTypeListGridContainer,true); //Load default config from Grid Component
        gridConfig.columns = this.tmJobTypeListService.getListGridColumns(this.vari[0]);
        gridConfig.editing = {
            "mode": 'row'
        };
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
                    this.navToFormViewTab();
                } else {
                    this.domain.currentSelectedRecord = e.data;
                    this.domain.currentRecordIndex = this.domain.originalGridData.indexOf(e.data);
                    this.domain.deleteDisable = (lodash.get(this.domain, "currentSelectedRecord.businessUnit", "") != this.userData.businessUnit);
                }
            }
        };
        gridConfig.stateStoring = this.tmJobTypeGridHelper.initGridStateStoring(this.domain.getGridSetting());
        gridConfig.toolbar = this.tmJobTypeGridHelper.getToolBarConfig(gridConfig.columns);

        return gridConfig;
    }

    changeSelectedRow() {
        let dataGrid = this.domain.dataGrid.getGridInstance();
        dataGrid.selectRows(this.domain.currentSelectedRecord as any[], false);
        GridHelper.scrollToSelectedListRowStandard(dataGrid);
    }
}
