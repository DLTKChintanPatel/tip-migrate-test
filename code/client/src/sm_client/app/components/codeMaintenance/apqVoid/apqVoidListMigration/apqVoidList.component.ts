// LINT_TAG 95164FFC0C32BA9DEFCA70DF60027C032F10A51AFD5523D1D3689DEC0CF132A0
'use strict';


import { Component, OnDestroy, OnInit, Inject, ViewChild} from '@angular/core';
import DataService from '../../../../../../common/dataservice/dataService';
import { TmJobTypeDomain } from '../tmJobType.domain';
import MessageDialogBoxService from '../../../../../messageDialogBox/messageDialogBox.service';
import {  GridComponent } from '../../../../../tipBasicComponents/grid/grid.component';
import {gridDoubleClick} from '../../../../../tipBasicComponents/grid/grid.component'
import {UIRouter} from '@uirouter/angular';


import {GRID_CONTAINERS_GENERIC_NAMES} from '../../../../../common/enums-angular';
import $log from 'hlog';
import { TipGridColumn, TipGridConfig } from '../../../../../tipBasicComponents/grid/grid.types';
import { GridHelper } from '../../../../../tipBasicComponents/grid/gridHelper.util';

import { TmJobTypeCommonController } from '../tmJobTypeCommon.controller';
import { TmJobTypeListService } from './tmJobTypeList.sevice';
import { TipGridDataSource } from '../../../../../tipBasicComponents/grid/gridDataSource.util';
import lodash from 'lodash';

@Component({
	selector: 'tm-job-type-list',
	templateUrl: './tmJobTypeList.html'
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
    dataService: DataService;
    uiRouter: UIRouter;
    vari: any[];
    @ViewChild(GridComponent) dataGrid: GridComponent;
    constructor(tmJobTypeListService: TmJobTypeListService, dataService: DataService,
        tmJobTypeDomain: TmJobTypeDomain, messageDialogBoxService: MessageDialogBoxService,
        uiRouter : UIRouter, @Inject('$rootScope') rootScope: any) {
        super("tmJobTypeList", tmJobTypeListService,dataService, messageDialogBoxService,uiRouter, tmJobTypeDomain, rootScope);
        this.tmJobTypeListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.TM_JOB_TYPE_LIST_GRID_CONTAINER;
        this.tmJobTypeListGenericName = GRID_CONTAINERS_GENERIC_NAMES.TM_JOB_TYPE_LIST_GRID_GENERIC_NAME;
        this.tmJobTypeListService = tmJobTypeListService;
        this.originalGridData = [];
        this.domain = tmJobTypeDomain;
        this.uiRouter = uiRouter;
        this.dataService = dataService;
        this.vari = this.dataService.languageObject;

        this.domain.mapSource = new DevExpress.data.DataSource({
            "store":    this.domain.originalGridData,
            "paginate": false
        });

        var self = this;
        $scope.$on('APQ_VOID_CHANGED', function () {
            self.changeSelectedRow();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
    ngOnInit(): void {
        super.onInit();
        this.rootScope.$on('LANGUAGE_READY', () => {
            this.vari = this.dataService.returnLanguage();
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
        this.tmJobTypeGridHelper = new GridHelper(this.dataService, this.tmJobTypeListGridContainer, this.tmJobTypeListGenericName, this.dataGrid.getGridInstance());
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
            $log.info('onContentReady');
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
            $log.info('onRowClick', e);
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

    getAPQVoidGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.apqVoidListService.getListGridColumns(self.vari[0]);
        self.baseColumnCount = gridConfig.columns.length;
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.export = {
            "enabled": false
        };
        gridConfig.paging = {
            "enabled":  false,
            "pageSize": 8
        };
        gridConfig.scrolling = {
            "mode": "standard"
        };
        gridConfig.height = 500;
        gridConfig.bindingOptions = {
            'dataSource':            'results',
            'editing.allowUpdating': false,
            'editing.allowDeleting': false,
            'editing.allowAdding':   false,
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            superOnContentReady(e);
            if (self.domain.originalGridData.length > 0) {
                let filter = e.component.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = e.component.getDataSource() ? e.component.getDataSource().sort() : null;

                if (self.domain.currentRecordIndex < 0) {
                    e.component.selectRowsByIndexes([ 0 ]);
                    self.domain.currentRecordIndex = 0;
                    self.domain.currentSelectedRecord = self.domain.originalGridData[0];
                } else {
                    $log.info("currentRecordIndex:", self.domain.currentRecordIndex);
                    e.component.selectRows([ self.domain.currentSelectedRecord ]);
                }

                self.domain.mapSource.filter(filter ? filter : null);
                self.domain.mapSource.sort(sortOptions ? sortOptions : null);
                self.domain.currentGridResults = self.domain.mapSource.store()._array;

                if (filter || sortOptions) {
                    self.domain.mapSource.load().done(items => {
                        self.domain.currentGridResults = items;
                        self.domain.currentRecordIndex = self.domain.currentGridResults.indexOf(self.domain.currentSelectedRecord);
                        if (self.domain.currentRecordIndex < 0) {
                            self.domain.currentRecordIndex = 0;
                        }
                        self.domain.currentSelectedRecord = self.domain.currentGridResults[self.domain.currentRecordIndex];
                    });
                }
            }
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    self.navToFormViewTab(e);
                } else {
                    self.domain.currentRecordIndex = self.domain.currentGridResults.indexOf(e.data);
                    self.domain.currentSelectedRecord = self.domain.currentGridResults[self.domain.currentRecordIndex];
                }
            }
        };
        let superOnRowScroll = gridConfig.onRowScroll;
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            superOnRowScroll(e);
        };

        gridConfig.stateStoring = initGridStateStoring(self, self.apqVoidGridContainer, self.apqVoidListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.apqVoidGridContainer, self.apqVoidListGenericName, self.gridConfigList, self.vari[0], false);
        };

        return gridConfig;
    }

    changeSelectedRow() {
        $log.info("changeSelectedRow: ", this.domain.currentRecordIndex);
        let dataGrid = getGridInstance(this.apqVoidGridContainer);
        dataGrid.selectRows([ this.domain.currentSelectedRecord ]);
        dataGrid.repaintRows([ this.domain.currentRecordIndex ]);
    }

    navToFormViewTab() {
        this.navigateToPage("apqvoidform", null, false);
    }
}
