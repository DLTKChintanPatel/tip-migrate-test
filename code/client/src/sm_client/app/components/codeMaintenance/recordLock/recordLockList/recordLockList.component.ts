// LINT_TAG 72E56C2EC98100DFEAC47B7D5C51E92A215A863E4A235C000F2B3A855581859C
'use strict';
import $log from 'hlog';
import { Component, OnInit, OnDestroy, AfterViewInit, Inject, ViewChild } from '@angular/core';
import { UIRouter } from '@uirouter/angular';

import DataService from '../../../../common/dataservice/dataService';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {RecordLockDomain} from '../recordLock.domain';
import { gridDoubleClick } from './../../../grid/grid.controller';
import { RecordLockCommonController } from '../recordLockCommon.controller';
import { RecordLockListService } from './recordLockList.service';
import { GridComponent } from '../../../tipBasicComponents/grid/grid.component';
import { GridHelper } from '../../../tipBasicComponents/grid/gridHelper.util';
import { TipGridDataSource } from '../../../tipBasicComponents/grid/gridDataSource.util';
import { TipGridConfig } from '../../../tipBasicComponents/grid/grid.types';
import { GRID_CONTAINERS_GENERIC_NAMES } from '../../../common/enums-angular';

@Component({
    selector: 'record-lock-list',
    templateUrl: './recordLockList.html',
})

export class RecordLockList extends RecordLockCommonController implements OnInit, OnDestroy, AfterViewInit {
    recordLockListService: RecordLockListService;
    dataService: DataService;
    domain: RecordLockDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    vari: any[];
    recordLockListGridContainer: string;
    recordLockListGridGenericName: string;
    currentRecordLockGridResults: any[];
    recordLockGridConfig: TipGridConfig<any>;
    recordLockGridDataSource: TipGridDataSource<any>;
    recordLockGridHelper: GridHelper;
    @ViewChild(GridComponent) dataGrid: GridComponent;
    constructor(recordLockListService: RecordLockListService, dataService: DataService,
        recordLockDomain: RecordLockDomain, messageDialogBoxService: MessageDialogBoxService,
        uiRouter: UIRouter, @Inject('$rootScope') rootScope: any) {
        super('recordLockList', dataService, uiRouter, recordLockDomain, rootScope);
        
        this.recordLockListService = recordLockListService;
        this.dataService = dataService;
        this.domain = recordLockDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.uiRouter = uiRouter;
        this.vari = this.dataService.languageObject;

        this.recordLockListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.AC_RECORD_LOCK_LIST_GRID_CONTAINER;
        this.recordLockListGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.MD_AC_RECORD_LOCK_LIST_GRID_GENERIC_NAME;
    }

    ngOnInit(): void {
        super.onInit();
        this.subscribeToEventQueueService(this.domain, 'RECORD_LOCK_RECORD_CHANGED', () => {
            this.changeSelectedRow();
        });
        this.subscribeToEventQueueService(this.domain, 'DELETE_DATA', () => {
            this.changeSelectedRow();
        })
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.domain.dataGrid = this.dataGrid;
        this.recordLockGridHelper = new GridHelper(this.dataService, this.recordLockListGridContainer, this.recordLockListGridGenericName, this.dataGrid.getGridInstance());
        this.recordLockGridDataSource = new TipGridDataSource(
            this.domain.getOriginalGridData.bind(this.domain),
            this.domain.getCurrentGridResults.bind(this.domain),
            this.domain.getCurrentSelectedRecord.bind(this.domain),
            this.domain.getCurrentRecordIndex.bind(this.domain),
            this.domain.setCurrentGridResults.bind(this.domain),
            this.domain.setCurrentSelectedRecord.bind(this.domain),
            this.domain.setCurrentRecordIndex.bind(this.domain),
        )
        this.loadData();
    }

    loadData() {
        if (this.domain.originalGridData) {
            this.currentRecordLockGridResults = this.domain.originalGridData;
        } else {
            this.currentRecordLockGridResults = [];
        }
        this.recordLockGridConfig = this.getListGridConfig(this);
    }

    changeSelectedRow() {
        let dataGrid = this.domain.dataGrid.getGridInstance();
        dataGrid.selectRows([this.domain.currentSelectedRecord], false);
        GridHelper.scrollToSelectedListRowAndPage(dataGrid,  this.domain.currentRecordIndex, this.domain.currentSelectedRecord);
    }

    getListGridConfig(self) {
        let gridConfig = GridComponent.getGridDefaultConfig(this.recordLockListGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.recordLockListService.getListGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;

        gridConfig.export = {
            "enabled": true,
            "fileName": 'DataFile',
            "allowExportSelectedData": true
        };
        gridConfig.scrolling = {
            "mode": 'standard',
            "showScrollbar": 'always',
            "useNative": false,
            "scrollByContent": true,
            "scrollByThumb": true
        };

        gridConfig.height = 500;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            e.component.beginUpdate();
            superOnContentReady(e);
            if (this.domain.originalGridData.length > 0) {
                this.recordLockGridDataSource.initializeSelectionOnContentReady(e.component, {
                    forceSelection: true,
                    changeRecordSelection: this.changeSelectedRow.bind(this)
                });
                this.recordLockGridDataSource.applyFilterAndSortingChanges(e.component, {
                    changeRecordSelection: this.changeSelectedRow.bind(this)
                });
            }
            e.component.endUpdate();
            this.recordLockGridDataSource.storeState(e.component, this.domain.setGridSetting.bind(this.domain));
                // let filter = dataGrid.getCombinedFilter();
                // $log.info('filter', filter);
                // let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;

                // let lastSelectedRow = self.domain.currentSelectedRecord;
                // let keys = dataGrid.getSelectedRowKeys();
                // if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
                //     e.component.selectRowsByIndexes(0);
                //     self.recordLockRowData = e.component.getSelectedRowsData()[0];
                //     if (self.recordLockRowData) {
                //         this.domain.currentSelectedRecord = self.recordLockRowData;
                //     }
                // } else if (lastSelectedRow) {
                //     this.changeSelectedRow();
                // }

                // self.mapSource.filter(filter ? filter : null);
                // self.mapSource.sort(sortOptions ? sortOptions : null);

                // self.domain.currentRecordLockGridResults = self.mapSource.store()._array;

                // if (filter || sortOptions) {
                //     self.mapSource.load()
                //         .done(function (items) {
                //             $log.info('My filtered datasource', items);
                //             self.domain.currentRecordLockGridResults = items;
                //             if (!self.domain.firstLoad) {
                //                 const newCurrentRecordIndex = items.indexOf(self.domain.currentSelectedRecord);
                //                 if (newCurrentRecordIndex === -1) {
                //                     self.domain.currentRecordIndex = 0;
                //                     self.setRecord(self.domain.currentRecordLockGridResults[self.domain.currentRecordIndex]);
                //                     self.changeSelectedRow();
                //                 } else {
                //                     self.domain.currentRecordIndex = newCurrentRecordIndex;
                //                 }
                //             } else {
                //                 self.domain.firstLoad = false;
                //             }
                //         });
                
            
        };

        gridConfig.stateStoring = this.recordLockGridHelper.initGridStateStoring(this.domain.getGridSetting());
        gridConfig.toolbar = this.recordLockGridHelper.getToolBarConfig(gridConfig.columns);

        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.uiRouter.stateService.go('app.codemaintenance.recordlock.recordlockformview');
                } else {
                    this.domain.currentSelectedRecord = e.data;
                    this.domain.currentRecordIndex = this.domain.originalGridData.indexOf(e.data);
                    this.changeSelectedRow();
                }
            }
        };

        return gridConfig;
    }

    openUnlockAllWarningModal() {
        let warningMessage = this.vari[0]['UNLOCK_ALL_RECORD_LOCK_WARNING'];
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.unlockAll();
                }
            });
    }

    unlockAll() {
        let gLockFilePkList = this.domain.originalGridData.filter(item => item.businessUnit == this.userData.businessUnit).map(item => item.glockFilePk);
        let params = {
            "gLockFilePkList": gLockFilePkList
        };

        this.recordLockListService.unlockRecordLocks(params).subscribe(data => {
            if (data?.success) {
                this.currentRecordLockGridResults = [];
                this.domain.originalGridData = [];
                this.domain.currentSelectedRecord = {};
            } else {
                let warningMessage = data.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        });
    }
}