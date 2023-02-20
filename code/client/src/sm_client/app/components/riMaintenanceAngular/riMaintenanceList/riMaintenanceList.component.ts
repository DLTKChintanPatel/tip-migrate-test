// LINT_TAG 951031106FA66DF2C6F2C6F66B4FD88EA4BAE2EF60EC27237DE2E2052E97E2E5
'use strict';
import $log from 'hlog';

import lodash from 'lodash';
import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from '@angular/core';

import { TipGridConfig } from '../../tipBasicComponents/grid/grid.types';
import { GridHelper } from '../../tipBasicComponents/grid/gridHelper.util';
import { GridComponent } from '../../tipBasicComponents/grid/grid.component';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import { StateInfoService } from 'src/sm_client/app/common/stateInfoService/stateInfoService.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { QueryBuilderConfig, QueryBuilderField, QueryBuilderQueryType, QueryParamsType, QuerySourceType } from '../../tipBasicComponents/query-builder/query-builder.types';
import { TipGridDataSource } from '../../tipBasicComponents/grid/gridDataSource.util';
import { RiMaintenanceDomain } from '../riMaintenance.domain';
import { RiMaintenanceListService } from './riMaintenanceList.service';
import { ReceivingMaintenanceService } from '../riMaintenance.service';
import { RiMaintenanceCommonController } from '../riMaintenanceCommon.controller';
import { triStateCheckBoxToggled } from 'src/sm_client/app/utils/dxUtils/dxCheckboxUtils';
import { UIRouter } from '@uirouter/core';

@Component({
    templateUrl: './riMaintenanceList.html',
    selector: 'ri-maintenance-list'
})
export class RiMaintenanceList extends RiMaintenanceCommonController implements OnInit, OnDestroy, AfterViewInit {
    angularDataService: AngularDataService;
    messageDialogBoxService: MessageDialogBoxService;
    stateInfoService: StateInfoService;
    addCol: {[key: string]: QueryBuilderField;};
    queryArg: QueryBuilderConfig;
    uiRouter: UIRouter;
    riMaintenanceGridContainer: string;
    riMaintenanceGenericName: string;
    savedQuery: QueryBuilderQueryType;
    qfQuery: QueryBuilderQueryType;
    riMaintenanceGridConfig: TipGridConfig<any>;
    riMaintenanceListGridDataSource: TipGridDataSource<any>;
    @ViewChild(GridComponent) dataGrid: GridComponent;
    riMaintenanceListGridHelper: GridHelper;
    doubleClickDelay: boolean;

    constructor(public domain: RiMaintenanceDomain, receivingMaintenanceService: ReceivingMaintenanceService, 
        public riMaintenanceListService: RiMaintenanceListService, public tipSharedService: TipSharedService) {
		super('riMaintenanceList', receivingMaintenanceService, domain, tipSharedService);

        this.angularDataService = tipSharedService.angularDataService;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.uiRouter = tipSharedService.uiRouter;
        this.stateInfoService = tipSharedService.stateInfoService;
    }

    ngOnInit(): void {
        this.riMaintenanceGridContainer = this.enums.RI_MAINTENANCE_LIST_GRID_CONTAINER;
        this.riMaintenanceGenericName = this.enums.RI_MAINTENANCE_LIST_GENERIC_NAME;
        this.savedQuery = null;

        this.addCol = {};
        this.addCol.active = {
            "display": 'ACTIVE',
            "val":     true
        };
        this.queryArg = {
            "queryType":    'RI_M',
            "accessName":   '',
            "useDefault":   true,
            "autoLoad":     true,
            "addCol":       this.addCol
        };

        this.subscribeToEventQueueService(this.domain, 'RI_MAINTENANCE_RECORD_CHANGED', () => {
            this.changeSelectedRow();
        });

        this.subscribeToEventQueueService(this.domain, 'RI_MAINTENANCE_RECORD_DELETED', () => {
            this.domain.createMapSource();
        });

        this.domain.firstRILoad = true;
    }

    ngAfterViewInit(): void {
        this.domain.dataGrid = this.dataGrid;
        this.riMaintenanceListGridHelper = new GridHelper(this.dataService, this.riMaintenanceGridContainer, 
            this.riMaintenanceGenericName, this.dataGrid.getGridInstance());
        this.domain.riMaintenanceListGridDataSource = new TipGridDataSource(
            this.domain.getOriginalGridData.bind(this.domain),
            this.domain.getCurrentGridResults.bind(this.domain),
            this.domain.getCurrentSelectedRecord.bind(this.domain),
            this.domain.getCurrentRecordIndex.bind(this.domain),
            this.domain.setCurrentGridResults.bind(this.domain),
            this.domain.setCurrentSelectedRecord.bind(this.domain),
            this.domain.setCurrentRecordIndex.bind(this.domain)
        );

        this.riMaintenanceGridConfig = this.getListGridConfig();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    refreshList() {
        if (this.savedQuery) {
            this.loadRIListGrid(this.savedQuery);
        }
    }

    handleQuery($event: QueryParamsType): void {
        let params: QueryBuilderQueryType = $event.params;
        if (params) {
            if (this.domain && this.domain.queryCheckBoxData) {
                params.waitingInspection = this.domain.queryCheckBoxData.waitingInspection;
                params.startedInspection = this.domain.queryCheckBoxData.startedInspection;
                params.completedInspection = this.domain.queryCheckBoxData.completedInspection;
                params.waitingSourceInspection = this.domain.queryCheckBoxData.waitingSourceInspection;
                params.startedSourceInspection = this.domain.queryCheckBoxData.startedSourceInspection;
                params.completedSourceInspection = this.domain.queryCheckBoxData.completedSourceInspection;
                if ( this.domain.queryCheckBoxData.skippable ) {
                    params.skippable = "T";
                } else if ( this.domain.queryCheckBoxData.skippable === false) {
                    params.skippable = "F";
                }
            }
            this.savedQuery = lodash.cloneDeep(params);
            this.loadRIListGrid(params, $event.querySource);
        }
    }

    loadRIListGrid(params: QueryBuilderQueryType, qsource?: QuerySourceType) {

        if (qsource == 'QF') {
            this.qfQuery = lodash.cloneDeep(params);
        }
        $log.info(`queryRIList start: ${new Date().getTime() - this.domain.startMs}`);
        this.riMaintenanceListService.queryRIList(params).subscribe( data => {
            $log.info(`queryRIList received: ${new Date().getTime() - this.domain.startMs}`);
            $log.info("queryRIList result: ", data);
            if ( data.message && data.messageType != "INFO") {
                let warningMessage = this.getVariMessage(data.message);
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (data.message) {
                    let warningMessage = this.getVariMessage(data.message);
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
                this.domain.clear();
                this.domain.riMaintenanceListData = data.riRecords;
                this.domain.createMapSource();
                this.clearGridSelection();
            }
        });
    }

    changeSelectedRow() {
        let dataGrid = this.dataGrid.getGridInstance();
        dataGrid.selectRows([this.domain.currentSelectedRI], false);
        // this.scrollToSelectedListRow(dataGrid, this.domain.currentRIIndex);
        GridHelper.scrollToSelectedListRowAndPage(dataGrid,  this.domain.getCurrentRecordIndex(), this.domain.getCurrentSelectedRecord());
    }

    getListGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.riMaintenanceGridContainer);
        gridConfig.columns = this.riMaintenanceListService.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": 'virtual'
        };
        gridConfig.paging = {
            "enabled":  false,
            "pageSize": 10
        };
        gridConfig.scrolling.columnRenderingMode = 'virtual';
        // gridConfig.scrolling.rowRenderingMode = 'virtual';
        gridConfig.height = 500;
        // let superOnContentReady = gridConfig.onContentReady;
        // gridConfig.onContentReady = (e) => {
        //     $log.info(`onContentReady start: ${new Date().getTime() - this.domain.startMs}`);
        //     e.component.beginUpdate();
        //     $log.info('onContentReady');
        //     superOnContentReady(e, true);

        //     if (self.domain.riMaintenanceListData.length > 0) {
        //         if (self.domain.firstRILoad) {
        //             self.domain.firstRILoad = false;
        //             self.domain.currentRiMaintenanceGridResults = self.mapSource.store()._array.slice();

        //             if (!angular.equals(self.domain.gridSettings, {})) {
        //                 self.domain.gridSettings.selectedRowKeys = [];
        //                 e.component.state(self.domain.gridSettings);
        //             }

        //             let keys = e.component.getSelectedRowKeys();
        //             if (keys.length == 0 && (self.domain.currentSelectedRI == null || angular.equals(self.domain.currentSelectedRI, {}))) {
        //                 self.domain.currentSelectedRI = self.domain.currentRiMaintenanceGridResults[0];
        //             }
        //             self.domain.currentRIIndex = self.domain.currentRiMaintenanceGridResults.indexOf(self.domain.currentSelectedRI);
        //             if (self.domain.currentRIIndex >= 0) {
        //                 self.changeSelectedRow();
        //                 super.initializeRiRecord();
        //             }
        //         }

        //         let newFilter = e.component.getCombinedFilter();
        //         let newSortOptions = getAllSortOptions(e.component);

        //         let isFilterOrSortChanged = self.isNewFilterOrSortApplied(self.filter, newFilter, self.sortOptions, newSortOptions);

        //         if (isFilterOrSortChanged) {
        //             self.filter = newFilter;
        //             self.sortOptions = newSortOptions;
        //             self.mapSource.filter(self.filter ? self.filter : null);
        //             self.mapSource.sort(self.sortOptions ? self.sortOptions : null);

        //             self.domain.currentRiMaintenanceGridResults = self.mapSource.store()._array.slice();

        //             self.mapSource.load().done((items) => {
        //                 $log.info('My filtered datasource', items);
        //                 self.domain.currentRiMaintenanceGridResults = items;
        //                 self.setRecordAfterSortOrFilterChanged();
        //             });
        //         }
        //     }
        //     self.domain.gridSettings = e.component.state();
        //     e.component.endUpdate();
        //     $log.info(`onContentReady end: ${new Date().getTime() - this.domain.startMs}`);
        // };

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
             $log.info('onContentReady');
            e.component.beginUpdate();
            if (superOnContentReady) {
                superOnContentReady(e);
            }
            this.domain.riMaintenanceListGridDataSource.initializeSelectionOnContentReady(e.component, {
                forceSelection: true,
                changeRecordSelection: this.changeSelectedRow.bind(this)
            });
            this.domain.riMaintenanceListGridDataSource.applyFilterAndSortingChanges(e.component, {
                changeRecordSelection: this.changeSelectedRow.bind(this)
            });
            e.component.endUpdate();
            this.domain.riMaintenanceListGridDataSource.storeState(e.component, this.domain.setGridSetting.bind(this.domain))
        };
        gridConfig.stateStoring = this.riMaintenanceListGridHelper.initGridStateStoring(this.domain.getGridSetting());
        gridConfig.toolbar = this.riMaintenanceListGridHelper.getToolBarConfig(gridConfig.columns);
        gridConfig.toolbar.items.push(GridHelper.getRefreshConfig(this.vari[0], this.refreshList.bind(this)));

        // gridConfig.stateStoring = initGridStateStoring(self, self.riMaintenanceGridContainer, self.riMaintenanceGenericName);
        // gridConfig.onToolbarPreparing = (e) => {
        //     getToolBarConfig(e, self, self.riMaintenanceGridContainer, self.riMaintenanceGenericName, self.gridConfigList, self.vari[0]);
        //     let mr = {
        //         "location": "before",
        //         "widget":   "dxButton",
        //         "options":  {
        //             "hint":    self.vari[0].REFRESH,
        //             "icon":    "refresh",
        //             "onClick": function () {
        //                 self.refreshList();
        //             },
        //         },
        //         "style": "padding-bottom: 6px"
        //     };
        //     e.toolbarOptions.items.unshift(mr);
        // };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter' && e.key) {
                if (this.doubleClickDelay) {
                    this.doubleClickDelay = false;
                    this.domain.currentSelectedRI = e.data;
                    this.domain.currentRIIndex = this.domain.currentRiMaintenanceGridResults.indexOf(e.data);
                    this.domain.modifiedRiIdentRec = {};
                    super.initializeRiRecord();
                    this.changeSelectedRow();
                    setTimeout(() => {
                        this.uiRouter.stateService.go("app.rimaintenance.rimaintenanceidentification");
                    }, 300);
                } else {
                    if (!this.doubleClickDelay) {
                        this.doubleClickDelay = true;
                        setTimeout(() => {
                            if (this.doubleClickDelay) {
                                this.doubleClickDelay = false;
                                this.domain.currentSelectedRI = e.data;
                                this.domain.currentRIIndex = this.domain.currentRiMaintenanceGridResults.indexOf(e.data);
                                this.domain.modifiedRiIdentRec = {};
                                super.initializeRiRecord();
                                this.changeSelectedRow();
                            }
                        }, 305);
                    }
                }
            }
        };

        gridConfig.onSelectionChanged = (e) => {
            if (e.selectedRowsData.length > 0) {
                this.domain.currentSelectedRI = e.selectedRowsData[0];
                this.domain.currentRIIndex = this.domain.currentRiMaintenanceGridResults.indexOf(e.selectedRowsData[0]);
            } else {
                this.clearGridSelection();
            }
        };

        return gridConfig;
    }

    clearGridSelection() {
        this.domain.currentRIIndex = -1;
        this.domain.currentSelectedRI = null;
        let dataGrid = this.dataGrid.getGridInstance();
        if (dataGrid) {
            let keys = dataGrid.getSelectedRowKeys();
            dataGrid.deselectRows(keys);
        }
    }

    setRecordAfterSortOrFilterChanged() {
        this.domain.currentRIIndex = this.domain.currentRiMaintenanceGridResults.indexOf(this.domain.currentSelectedRI);
        if (this.domain.currentRIIndex == -1) {
            if (this.domain.currentRiMaintenanceGridResults.length > 0) {
                this.domain.currentRIIndex = 0;
                this.domain.currentSelectedRI = this.domain.currentRiMaintenanceGridResults[0];
            } else {
                this.clearGridSelection();
            }
        }
        super.initializeRiRecord();
        this.changeSelectedRow();
    }

    isSourceInspActive() {
        return this.domain.riSetup && this.domain.riSetup.activateSrcInsp == 'T';
    }

    checkBoxToggled(event: any): void {
        triStateCheckBoxToggled(event);
    }

    clearQuery(): void {
        this.savedQuery = null;
    }

}
