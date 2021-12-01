// LINT_TAG CE97819CA73B0175ECD7C379BBF3CAA4E65D83B5EEAEA7B40E0966DB813FDDDA
'use strict';
import $log from 'hlog';
import { last } from 'lodash';
import RskProcessReportTypeController from '../rskProcessReportType.controller';
import GridController from '../../../../../grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    gridDoubleClick
} from '../../../../../grid/grid.controller';

class RskProcessReportTypeListController extends RskProcessReportTypeController {
    constructor(rskProcessReportTypeListService, dataService, $state, rskProcessReportTypeDomain, $q, $scope, $timeout, rskProcessReportTypeService, messageDialogBoxService) {
        super("rskProcessReportTypeList", rskProcessReportTypeService, dataService, $state, rskProcessReportTypeDomain, $q, $scope, $timeout, messageDialogBoxService);
        this.rskProcessReportTypeListService = rskProcessReportTypeListService;
        this.rskProcessReportTypeListGridContainer = this.enums.RSK_PROCESS_REPORT_TYPE_LIST_GRID_CONTAINER;
        this.rskProcessReportTypeListGridGenericName = this.enums.RSK_PROCESS_REPORT_TYPE_LIST_GRID_GENERIC_NAME;
        this.rskProcessReportMapSource = null;
        this.firstLoad = true;
        this.filter = null;
        this.sortOptions = null;
        let self = this;
        this.setIsReadOnlyValue();

        this.scope.$on('RSK_PROCESS_REPORT_TYPE_RECORD_CHANGED', function (event, arg) {
            self.changeSelectedRow();
        });

        this.rskProcessReportTypeListGridConfig = this.getRskProcessReportTypeListGridConfig(this);
        this.loadData();
    }

    loadData() {
        if (!this.domain.rskProcessReportTypeGridData || this.domain.rskProcessReportTypeGridData.length < 1) {
            let params = {
                "businessUnit": this.userData.businessUnit
            };
            this.rskProcessReportTypeListService.getRskProcessReportList(params).then(data => {
                if (data.message) {
                    this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.rskProcessReportList) {
                        let dateModifiedData = data.rskProcessReportList.map(row => {
                            this.convertDataForUi(row);
                            return row;
                        });
                        this.domain.rskProcessReportTypeGridData = dateModifiedData;
                    } else {
                        this.domain.rskProcessReportTypeGridData = [];
                    }
                    this.firstLoad = true;
                    this.setMapSource();
                }
            });
        } else {
            this.setMapSource();
        }
    }

    getRskProcessReportTypeListGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.rskProcessReportTypeListService.getRskProcessReportTypeListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": 'virtual'
        };
        gridConfig.height = 500;
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);

            if (this.domain.rskProcessReportTypeGridData.length > 0) {
                let newFilter = e.component.getCombinedFilter();
                let newSortOptions = e.component.getDataSource() ? e.component.getDataSource().sort() : null;
                let lastSelectedRow = self.domain.currentSelectedRecord;
                let keys = e.component.getSelectedRowKeys();
                if (keys.length == 0 && this.objectIsEmpty(lastSelectedRow)) {
                    e.component.selectRowsByIndexes(0);
                    self.rskProcessReportTypeRowData = e.component.getSelectedRowsData(0)[0];
                    if (self.rskProcessReportTypeRowData) {
                        self.domain.currentSelectedRecordOriginalData = self.rskProcessReportTypeRowData;
                        self.domain.currentSelectedRecord = angular.copy(self.rskProcessReportTypeRowData);
                    }
                } else if (lastSelectedRow) {
                    self.changeSelectedRow();
                }

                if (JSON.stringify(newFilter) !== JSON.stringify(self.filter) || JSON.stringify(newSortOptions) !== JSON.stringify(self.sortOptions)) {
                    self.sortOptions = newSortOptions;
                    self.filter = newFilter;
                    if (self.rskProcessReportMapSource) {
                        self.rskProcessReportMapSource.filter(self.filter ? self.filter : null);
                        self.rskProcessReportMapSource.sort(self.sortOptions ? self.sortOptions : null);

                        self.domain.rskProcessReportTypeGridResults = self.rskProcessReportMapSource.store() ?
                            self.rskProcessReportMapSource.store()._array : [];

                        if (self.filter || self.sortOptions) {
                            self.rskProcessReportMapSource.load()
                                .done(function (items) {
                                    $log.info('My filtered datasource', items);
                                    self.domain.rskProcessReportTypeGridResults = items;
                                    if (!self.firstLoad) {
                                        let newCurrentRecordIndex = items.findIndex(row => row.rskRptType === self.domain.currentSelectedRecord.rskRptType);
                                        if (newCurrentRecordIndex === -1) {
                                            self.domain.currentRecordIndex = 0;
                                            self.setRecord(self.domain.rskProcessReportTypeGridResults[self.domain.currentRecordIndex]);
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
        gridConfig.stateStoring = initGridStateStoring(self, self.rskProcessReportTypeListGridContainer, self.rskProcessReportTypeListGridGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.rskProcessReportTypeListGridContainer, self.rskProcessReportTypeListGridGenericName, self.rskProcessReportTypeListGridConfig, self.vari[0]);
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.$state.go('app.rskprocessreporttype.rskprocessreporttypegeneral');
                } else {
                    this.domain.currentSelectedRecord = e.data;
                    this.domain.currentSelectedRecordOriginalData = angular.copy(this.domain.currentSelectedRecord);
                    this.domain.currentRecordIndex = this.domain.rskProcessReportTypeGridResults.findIndex((data) => {
                        return data.businessUnit == e.data.businessUnit && data.rskRptType == e.data.rskRptType;
                    });
                    this.changeSelectedRow();
                }
            }
        };

        return gridConfig;
    }

    setMapSource() {
        this.rskProcessReportMapSource = new DevExpress.data.DataSource({
            "store":    angular.copy(this.domain.rskProcessReportTypeGridData),
            "paginate": false
        });
        this.domain.rskProcessReportTypeGridResults = this.rskProcessReportMapSource.store()._array;
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.rskProcessReportTypeListGridContainer);
        dataGrid.selectRows(this.domain.currentSelectedRecord, false);
    }
}

export default RskProcessReportTypeListController;