// LINT_TAG C0526925B81D3637706F047E78CCE857E86266F03AFBE519A29D1D08690FBFA8
'use strict';
import $log from 'hlog';
import { last } from 'lodash';
import FmeProcessReportTypeController from '../fmeProcessReportType.controller';
import GridController from './../../../../../grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    gridDoubleClick
} from './../../../../../grid/grid.controller';

class FmeProcessReportTypeListController extends FmeProcessReportTypeController {
    constructor(fmeProcessReportTypeListService, dataService, $state, fmeProcessReportTypeDomain, $q, $scope, $timeout, fmeProcessReportTypeService, messageDialogBoxService) {
        super("fmeProcessReportTypeList", fmeProcessReportTypeService, dataService, $state, fmeProcessReportTypeDomain, $q, $scope, $timeout, messageDialogBoxService);
        this.fmeProcessReportTypeListService = fmeProcessReportTypeListService;
        this.fmeProcessReportTypeListGridContainer = this.enums.FME_PROCESS_REPORT_TYPE_LIST_GRID_CONTAINER;
        this.fmeProcessReportTypeListGridGenericName = this.enums.FME_PROCESS_REPORT_TYPE_LIST_GRID_GENERIC_NAME;
        this.fmeProcessReportMapSource = null;
        this.firstLoad = true;
        this.filter = null;
        this.sortOptions = null;
        let self = this;
        this.setIsReadOnlyValue();

        this.scope.$on('FME_PROCESS_REPORT_TYPE_RECORD_CHANGED', function (event, arg) {
            self.changeSelectedRow();
        });

        this.fmeProcessReportTypeListGridConfig = this.getFmeProcessReportTypeListGridConfig(this);
        this.loadData();
    }

    loadData() {
        if (!this.domain.fmeProcessReportTypeGridData || this.domain.fmeProcessReportTypeGridData.length < 1) {
            let params = {
                "businessUnit": this.userData.businessUnit
            };
            this.fmeProcessReportTypeListService.getFmeProcessReportList(params).then(data => {
                if (data.message) {
                    this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.fmeProcessReportList) {
                        let dateModifiedData = data.fmeProcessReportList.map(row => {
                            this.convertDataForUi(row);
                            return row;
                        });
                        this.domain.fmeProcessReportTypeGridData = dateModifiedData;
                    } else {
                        this.domain.fmeProcessReportTypeGridData = [];
                    }
                    this.firstLoad = true;
                    this.setMapSource();
                }
            });
        } else {
            this.setMapSource();
        }
    }

    getFmeProcessReportTypeListGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.fmeProcessReportTypeListService.getFmeProcessReportTypeListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.paging = {
            "enabled":  false,
            "pageSize": 8
        };
        gridConfig.height = 500;
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);

            if (this.domain.fmeProcessReportTypeGridData.length > 0) {
                let newFilter = e.component.getCombinedFilter();
                let newSortOptions = e.component.getDataSource() ? e.component.getDataSource().sort() : null;
                let lastSelectedRow = self.domain.currentSelectedRecord;
                let keys = e.component.getSelectedRowKeys();
                if (keys.length == 0 && this.objectIsEmpty(lastSelectedRow)) {
                    e.component.selectRowsByIndexes(0);
                    self.fmeProcessReportTypeRowData = e.component.getSelectedRowsData(0)[0];
                    if (self.fmeProcessReportTypeRowData) {
                        self.domain.currentSelectedRecordOriginalData = self.fmeProcessReportTypeRowData;
                        self.domain.currentSelectedRecord = angular.copy(self.fmeProcessReportTypeRowData);
                    }
                } else if (lastSelectedRow) {
                    self.changeSelectedRow();
                }

                if (JSON.stringify(newFilter) !== JSON.stringify(self.filter) || JSON.stringify(newSortOptions) !== JSON.stringify(self.sortOptions)) {
                    self.sortOptions = newSortOptions;
                    self.filter = newFilter;
                    if (self.fmeProcessReportMapSource) {
                        self.fmeProcessReportMapSource.filter(self.filter ? self.filter : null);
                        self.fmeProcessReportMapSource.sort(self.sortOptions ? self.sortOptions : null);

                        self.domain.fmeProcessReportTypeGridResults = self.fmeProcessReportMapSource.store() ?
                            self.fmeProcessReportMapSource.store()._array : [];

                        if (self.filter || self.sortOptions) {
                            self.fmeProcessReportMapSource.load()
                                .done(function (items) {
                                    $log.info('My filtered datasource', items);
                                    self.domain.fmeProcessReportTypeGridResults = items;
                                    if (!self.firstLoad) {
                                        let newCurrentRecordIndex = items.findIndex(row => row.fmeRptType === self.domain.currentSelectedRecord.fmeRptType);
                                        if (newCurrentRecordIndex === -1) {
                                            self.domain.currentRecordIndex = 0;
                                            self.setRecord(self.domain.fmeProcessReportTypeGridResults[self.domain.currentRecordIndex]);
                                            self.changeSelectedRow();
                                        } else {
                                            self.domain.currentRecordIndex = newCurrentRecordIndex;
                                            self.changeSelectedRow();
                                        }
                                    } else {
                                        self.firstLoad = false;
                                    }
                                });
                        }
                    }
                }
            }
        };
        gridConfig.stateStoring = initGridStateStoring(self, self.fmeProcessReportTypeListGridContainer, self.fmeProcessReportTypeListGridGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.fmeProcessReportTypeListGridContainer, self.fmeProcessReportTypeListGridGenericName, self.fmeProcessReportTypeListGridConfig, self.vari[0]);
        };
        let superOnRowScroll = gridConfig.onRowScroll;
        gridConfig.onSelectionChanged = (e) => {
            superOnRowScroll(e);
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.$state.go('app.fmeprocessreporttype.fmeprocessreporttypegeneral');
                } else {
                    this.domain.currentSelectedRecord = e.data;
                    this.domain.currentSelectedRecordOriginalData = angular.copy(this.domain.currentSelectedRecord);
                    this.domain.currentRecordIndex = this.domain.fmeProcessReportTypeGridResults.indexOf(e.data);
                    this.changeSelectedRow();
                }
            }
        };

        return gridConfig;
    }

    setMapSource() {
        this.fmeProcessReportMapSource = new DevExpress.data.DataSource({
            "store":    angular.copy(this.domain.fmeProcessReportTypeGridData),
            "paginate": false
        });
        this.domain.fmeProcessReportTypeGridResults = this.fmeProcessReportMapSource.store()._array;
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.fmeProcessReportTypeListGridContainer);
        dataGrid.selectRows(this.domain.currentSelectedRecord, false);
        this.scrollToSelectedListRow(dataGrid, this.domain.currentRecordIndex);
    }

    scrollToSelectedListRow ( dataGrid, rowIndex ) {
        if ( rowIndex >= 0 ) {
            let pgSize = dataGrid.pageSize();
            let pageIndex = Math.floor( rowIndex / pgSize );
            if ( pageIndex !== dataGrid.pageIndex() ) {
                dataGrid.pageIndex( pageIndex );
            }
        }
    }
}

export default FmeProcessReportTypeListController;