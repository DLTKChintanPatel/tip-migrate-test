// LINT_TAG 95164FFC0C32BA9DEFCA70DF60027C032F10A51AFD5523D1D3689DEC0CF132A0
'use strict';

import { Component, OnDestroy, OnInit, Inject, ViewChild} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { ApqVoidDomain } from '../apqVoid.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {  GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import {gridDoubleClick} from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component'
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import {GRID_CONTAINERS_GENERIC_NAMES} from 'src/sm_client/app/components/common/enums-angular';
// TODO: Fix hlog import - import $log from "hlog";
import {  TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';

import { ApqVoidCommonController } from '../apqVoidCommon.controller';
import { ApqVoidListService } from './apqVoidList.service';
import { TipGridDataSource } from 'src/sm_client/app/components/tipBasicComponents/grid/gridDataSource.util';
import * as lodash from 'lodash';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';

@Component({
	selector: 'apq-void-list',
	templateUrl: './apqVoidList.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,        FormsModule
    ],  })

  export class ApqVoidList extends ApqVoidCommonController implements OnInit, OnDestroy {
    apqVoidListService: ApqVoidListService;
    apqVoidListGridContainer: string;
    apqVoidListGenericName: string;
    originalGridData: any[];
    originalGridDataSource: TipGridDataSource<any>;
    domain: ApqVoidDomain;
    apqVoidListGridConfig: TipGridConfig<any>;
    apqVoidGridHelper: GridHelper;
    angularDataService: AngularDataService;
    navigationService: NavigationService;
    vari: any[];
    @ViewChild(GridComponent) dataGrid: GridComponent;
    constructor(apqVoidListService: ApqVoidListService, angularDataService: AngularDataService,
        apqVoidDomain: ApqVoidDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService : NavigationService, tipSharedService: TipSharedService) {
        super("apqVoidList", apqVoidListService,angularDataService, messageDialogBoxService,navigationService, apqVoidDomain, tipSharedService);
        this.apqVoidListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.TM_JOB_TYPE_LIST_GRID_CONTAINER;
        this.apqVoidListGenericName = GRID_CONTAINERS_GENERIC_NAMES.APQ_VOID_LIST_GENERIC_NAME;
        this.apqVoidListService = apqVoidListService;
        this.originalGridData = [];
        this.domain = apqVoidDomain;
        this.navigationService = navigationService;
        this.angularDataService = angularDataService;
        this.vari = this.angularDataService.languageObject;
        this.setAccess();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
    ngOnInit(): void {
        super.onInit();
        this.subscribeToEventQueueService(this.domain, "APQ_VOID_CHANGED", () => {
            this.changeSelectedRow();
        });
    }

    ngAfterViewInit() {
        this.domain.dataGrid = this.dataGrid;
        this.apqVoidGridHelper = new GridHelper(this.angularDataService, this.apqVoidListGridContainer, this.apqVoidListGenericName, this.dataGrid.getGridInstance());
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
        this.apqVoidListGridConfig = this.getListGridConfig();
    }

    getListGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.apqVoidListGridContainer,true); //Load default config from Grid Component
        gridConfig.columns = this.apqVoidListService.getListGridColumns(this.vari[0]);
        gridConfig.scrolling = {
            "mode": 'standard',
            "showScrollbar": 'always',
            "useNative": false,
            "scrollByContent": true,
            "scrollByThumb": true
        };
        gridConfig.export = {
            "enabled": true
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
                    this.navToFormTab();
                } else {
                    this.domain.currentSelectedRecord = e.data;
                    this.domain.currentRecordIndex = this.domain.originalGridData.indexOf(e.data);
                    this.domain.deleteDisable = (lodash.get(this.domain, "currentSelectedRecord.businessUnit", "") != this.userData.businessUnit);
                }
            }
        };
        gridConfig.stateStoring = this.apqVoidGridHelper.initGridStateStoring(this.domain.getGridSetting());
        gridConfig.toolbar = this.apqVoidGridHelper.getToolBarConfig(gridConfig.columns);

        return gridConfig;
    }

    changeSelectedRow() {
        let dataGrid = this.domain.dataGrid.getGridInstance();
        dataGrid.selectRows(this.domain.currentSelectedRecord as any[], false);
        GridHelper.scrollToSelectedListRowStandard(dataGrid);
    }

    navToFormTab() {
        this.navigateToPage("apqvoidform", null, false);
    }
}
