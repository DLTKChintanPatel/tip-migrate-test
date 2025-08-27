// LINT_TAG F154FD054619F1436C8D55BB471288081AA0C34E6E84AB8FB327C4EEE634A338
'use strict';

import { Component, OnDestroy, OnInit, ViewChild} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { TmPersonnelClassDomain } from '../tmPersonnelClass.domain';
import MessageDialogBoxService from '../../../../../messageDialogBox/messageDialogBox.service';
import {  GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import {gridDoubleClick} from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component'
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import {GRID_CONTAINERS_GENERIC_NAMES} from 'src/sm_client/app/components/common/enums-angular';
// TODO: Fix hlog import - import $log from "hlog";
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { TmPersonnelClassCommonController } from '../tmPersonnelClassCommon.controller';
import { TmPersonnelClassListService } from './tmPersonnelClassList.service';
import { TipGridDataSource } from 'src/sm_client/app/components/tipBasicComponents/grid/gridDataSource.util';
import * as lodash from 'lodash';

@Component({
	selector: 'tm-personnel-class-list',
	templateUrl: './tmPersonnelClassList.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,        FormsModule
    ],    
  })
  export class TmPersonnelClassList extends TmPersonnelClassCommonController implements OnInit, OnDestroy {
    tmPersonnelClassListService: TmPersonnelClassListService;
    tmPersonnelClassListGridContainer: string;
    tmPersonnelClassListGenericName: string;
    originalGridData: any[];
    originalGridDataSource: TipGridDataSource<any>;
    domain: TmPersonnelClassDomain;
    tmPersonnelClassListGridConfig: TipGridConfig<any>;
    tmPersonnelClassGridHelper: GridHelper;
    navigationService: NavigationService;
    vari: any[];
    @ViewChild(GridComponent) dataGrid: GridComponent;
    constructor(tmPersonnelClassListService: TmPersonnelClassListService,
        tmPersonnelClassDomain: TmPersonnelClassDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService : NavigationService, tipSharedService: TipSharedService) {
        super("tmPersonnelClassList", tmPersonnelClassListService, messageDialogBoxService, navigationService, tmPersonnelClassDomain, tipSharedService);
        this.tmPersonnelClassListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.TM_PERSONNEL_CLASS_LIST_GRID_CONTAINER;
        this.tmPersonnelClassListGenericName = GRID_CONTAINERS_GENERIC_NAMES.TM_PERSONNEL_CLASS_LIST_GRID_GENERIC_NAME;
        this.tmPersonnelClassListService = tmPersonnelClassListService;
        this.originalGridData = [];
        this.domain = tmPersonnelClassDomain;
        this.navigationService = navigationService;
        this.angularDataService = tipSharedService.angularDataService;
        this.vari = this.angularDataService.languageObject;
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngOnInit(): void {
        super.onInit();
        this.subscribeToEventQueueService(this.tipSharedService.appDomain, 'LANGUAGE_READY', () => {
            this.vari = this.angularDataService.returnLanguage();
            this.tmPersonnelClassListGridConfig = this.listGetGridConfig();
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
        this.tmPersonnelClassGridHelper = new GridHelper(this.angularDataService, this.tmPersonnelClassListGridContainer, this.tmPersonnelClassListGenericName, this.dataGrid.getGridInstance());
        this.originalGridDataSource = new TipGridDataSource(
            this.domain.getOriginalGridData.bind(this.domain),
            this.domain.getCurrentGridResults.bind(this.domain),
            this.domain.getCurrentSelectedRecord.bind(this.domain),
            this.domain.getCurrentRecordIndex.bind(this.domain),
            this.domain.setCurrentGridResults.bind(this.domain),
            this.domain.setCurrentSelectedRecord.bind(this.domain),
            this.domain.setCurrentRecordIndex.bind(this.domain)
        )
        this.setRecordAccess();
        this.loadData();
    }

    loadData() {
        if (this.domain.originalGridData && this.domain.originalGridData.length > 0) {
            this.originalGridData = this.domain.originalGridData;
        } else {
            this.originalGridData = [];
            this.domain.originalGridData = [];
        }
        this.tmPersonnelClassListGridConfig = this.listGetGridConfig();
    }

    listGetGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.tmPersonnelClassListGridContainer,true); //Load default config from Grid Component
        gridConfig.columns = this.tmPersonnelClassListService.getListGridColumns(this.vari[0]);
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
                    this.setRecordAccess();
                }
            }
        };
        gridConfig.stateStoring = this.tmPersonnelClassGridHelper.initGridStateStoring(this.domain.getGridSetting());
        gridConfig.toolbar = this.tmPersonnelClassGridHelper.getToolBarConfig(gridConfig.columns);

        return gridConfig;
    }

    changeSelectedRow() {
        let dataGrid = this.domain.dataGrid.getGridInstance();
        dataGrid.selectRows(this.domain.currentSelectedRecord as any[], false);
        GridHelper.scrollToSelectedListRowStandard(dataGrid);
    }
}

