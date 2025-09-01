// LINT_TAG DFC6A5267D0F6927EF7DB6FE79A06767A0E9AAEB3697561C44A18F4C8867670F
'use strict';

import { Component, OnDestroy, OnInit, Inject, ViewChild, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { FindingCodeDomain } from '../findingCode.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {  GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import {gridDoubleClick} from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component'
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import {GRID_CONTAINERS_GENERIC_NAMES} from 'src/sm_client/app/components/common/enums-angular';
// TODO: Fix hlog import - import $log from "hlog";
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';

import { FindingCodeCommonController } from '../findingCodeCommon.controller';
import { FindingCodeListService } from './findingCodeList.service';
import { TipGridDataSource } from 'src/sm_client/app/components/tipBasicComponents/grid/gridDataSource.util';
import * as lodash from 'lodash';

@Component({
	selector: 'finding-code-list',
	templateUrl: './findingCodeList.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,        FormsModule
    ],  })
export class FindingCodeList extends FindingCodeCommonController implements OnInit, OnDestroy {
    findingCodeListService: FindingCodeListService;
    findingCodeListGridContainer: string;
    findingCodeListGenericName: string;
    originalGridData: any[];
    originalGridDataSource: TipGridDataSource<any>;
    domain: FindingCodeDomain;
    findingCodeListGridConfig: TipGridConfig<any>;
    findingCodeGridHelper: GridHelper;
    angularDataService: AngularDataService;
    navigationService: NavigationService;
    vari: any[];
    @ViewChild(GridComponent) dataGrid: GridComponent;
    constructor(findingCodeListService: FindingCodeListService, angularDataService: AngularDataService, findingCodeDomain: FindingCodeDomain, messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, tipSharedService: TipSharedService, private router: Router) {
        super("findingCodeList", findingCodeListService,angularDataService, messageDialogBoxService, navigationService, findingCodeDomain, tipSharedService);
        this.findingCodeListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.FINDING_CODE_GRID_CONTAINER;
        this.findingCodeListGenericName = GRID_CONTAINERS_GENERIC_NAMES.FINDING_CODE_GRID_GENERIC_NAME;
        this.findingCodeListService = findingCodeListService;
        this.originalGridData = [];
        this.domain = findingCodeDomain;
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
        this.subscribeToEventQueueService(this.domain, "FINDING_CODE_RECORD_CHANGED", () => {
            this.changeSelectedRow();
        });
    }
    ngAfterViewInit() {
        this.domain.dataGrid = this.dataGrid;
        this.findingCodeGridHelper = new GridHelper(this.angularDataService, this.findingCodeListGridContainer, this.findingCodeListGenericName, this.dataGrid.getGridInstance());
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
        this.findingCodeListGridConfig = this.getListGridConfig();
    }

    changeSelectedRow() {
        let dataGrid = this.domain.dataGrid.getGridInstance();
        dataGrid.selectRows(this.domain.currentSelectedRecord as any[], false);
        GridHelper.scrollToSelectedListRowStandard(dataGrid);
    }

    getListGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.findingCodeListGridContainer,true); //Load default config from Grid Component
        gridConfig.columns = this.findingCodeListService.getListGridColumns(this.vari[0]);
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
                    this.router.navigate([this.navigationService.getRouteForState('app.codemaintenance.findingcode.findingcodeformview')]));
                } else {
                    this.domain.currentSelectedRecord = e.data;
                    this.domain.currentRecordIndex = this.domain.originalGridData.indexOf(e.data);
                    this.domain.deleteDisable = (lodash.get(this.domain, "currentSelectedRecord.businessUnit", "") != this.userData.businessUnit);
                }
            }
        };
        gridConfig.stateStoring = this.findingCodeGridHelper.initGridStateStoring(this.domain.getGridSetting());
        gridConfig.toolbar = this.findingCodeGridHelper.getToolBarConfig(gridConfig.columns);

        return gridConfig;
    }
}

