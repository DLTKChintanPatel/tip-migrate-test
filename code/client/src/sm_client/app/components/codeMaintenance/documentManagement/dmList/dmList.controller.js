// LINT_TAG 4E1DB9870EC26EB1DFA92B78EF7E3156F0CD9A29BFD2D5D8AB41D2EF2F01327F
'use strict';
import $log from 'hlog';
import documentManagementController from '../documentManagement.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig, gridGetSelectedRowsDataAll } from '../../../grid/grid.controller';
import { openCopyMultiNcForm } from '../../../common/copyMultiNcForm/copyMultiNcForm.controller';

class dmListController extends documentManagementController {
    constructor(dmListService, dataService, $state, documentManagementdomain, $stateParams, $q, $scope, $compile, $location, $timeout, shopfloorexecutiondomain) {
        super('dmList', dataService, documentManagementdomain, dmListService, $state, $stateParams, $q, $scope, $compile, $timeout, $location);

        this.dmListGridContainer = 'dmListGridContainer';
        this.dmListGenericName = this.enums.DOCUMENT_MANAGMENT_LIST_GENERIC_NAME;
        this.dmListService = dmListService;
        this.domain = documentManagementdomain;
        this.qyeryButton = false;

        this.autoload = (this.domain.dmResults.length > 0 || this.passedQuery) ? false : true;
        this.queryArg = {
            "queryType": 'DM',
            "accessName": '',
            "useDefault": true,
            "loadFunction": this.loadDmListGrid,
            "autoLoad": this.autoload,
            "ctx": this
        };

        let self = this;
        if (this.vari) {
            this.dmListGridConfig = this.listGetGridConfig(this);
        } else {
            $scope.$on('LANGUAGE_READY', function () {
                self.vari = self.dataService.returnLanguage();
                self.dmListGridConfig = self.listGetGridConfig(self);
            });
        }

        $scope.$on('SEND_QB_PREP', function () {
            $log.info("Broadcast for prep_querybuilder");
            $scope.$broadcast("PREP_QUERYBUILDER", self.queryArg);
        });

    }


    listGetGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.dmListService.getListGridColumns(this.vari[0], this.$scope, this.$compile);
        self.baseColumnCount = gridConfig.columns.length;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.export = {
            "enabled": false
        };
        gridConfig.paging = {
            "enabled": false
        };
        gridConfig.scrolling = {
            "mode": "virtual"
        };
        gridConfig.height = 500;
        gridConfig.pageSize = 10;
        gridConfig.bindingOptions = {
            'dataSource': 'vm.results',
            'editing.allowUpdating': false,
            'editing.allowDeleting': 'vm.gridcanedit',
            'editing.allowAdding': 'vm.gridcanedit',
        };
        gridConfig.selection = {
            "mode": 'single'
        };
        gridConfig.columnAutoWidth = true;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            superOnContentReady(e);

            if (this.domain.dmResults.length > 0 && this.firstLoad) {
                this.firstLoad = false;
                var dataGrid = getGridInstance(self.dmListGridContainer);
                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;

                var lastSelectedRow = self.domain.getSelectedListRow();
                var keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && lastSelectedRow == null) {
                    e.component.selectRowsByIndexes(0);
                    self.dmRowData = e.component.getSelectedRowsData(0)[0];
                    self.domain.setSelectedListRow(self.dmRowData);
                    // if (self.chPwAdmin.allowViewWdPriorToWcl == 'F' && self.isLowerThanWCL(self.chRowData)) {
                    //     $('#chDisposition').hide();
                    // } else {
                    //     $('#chDisposition').show();
                    // }
                } else if (lastSelectedRow) {
                    this.changeSelectedRow();
                }

                self.mapSource.filter(filter ? filter : null);
                self.mapSource.sort(sortOptions ? sortOptions : null);

                self.domain.setCurrentGridResults(self.mapSource.store() ? self.mapSource.store()._array : []);

                let self_ = this;
                if (filter || sortOptions) {
                    self_.mapSource.load()
                        .done(function (items) {
                            $log.info('My filtered datasource', items);
                            self_.domain.setCurrentGridResults(items);
                            if (!self_.firstLoad) {
                                self_.domain.currentRecordIndex = 0;
                                self_.setRecord((self.domain.getCurrentGridResults()[self_.domain.currentRecordIndex]), self.parentScope);
                                self_.changeSelectedRow();
                                // } else {
                                //     self_.firstLoad = false;
                            }
                        });
                    // } else {
                    //     self_.firstLoad = false;
                }

                // if (Object.keys(self.domain.getChData()).length == 0) {
                //     self.loadSelectedListRow(self.domain.selectedListRow);
                // }

                if (self.repaintGrid) { // grid isn't always loading showing all data
                    self.repaintGrid = false;
                    dataGrid.repaint();
                }
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            // if (e.currentDeselectedRowKeys.length > 0) {
            //     super.unlockCh(e.currentDeselectedRowKeys[0].chsn);
            // }
            self.domain.clear();
        };
        gridConfig.onRowClick = (e) => {
            // standard gridDoubleClick doesn't work, as we need both single & double click.
            // the only difference is whether or not we navigate to the new page
            if (this.clickTimer && this.lastRowCLickedId === e.rowIndex) {
                clearTimeout(this.clickTimer);
                this.clickTimer = null;
                this.lastRowCLickedId = e.rowIndex;
                // console.log('double');
                self.listGridSelect(e.key);
            } else {
                this.clickTimer = setTimeout(function () {
                    // console.log('single');
                    self.listGridSelect(e.key);
                }, 350);
            }
            this.lastRowCLickedId = e.rowIndex;
        };
        gridConfig.onRowRemoving = (e) => {
            $log.info('onRowRemoving', e);
        };
        gridConfig.onInitNewRow = (e) => {
            $log.info('onInitNewRow', e);
        };
        // gridConfig.stateStoring = self.ourInitGridStateStoring(self.dmListGridContainer, self.dmListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.dmListGridContainer, self.dmListGenericName, self.gridConfigList, self.vari[0], self.qyeryButton);
            let mr = {
                "location": "after",
                "widget": "dxButton",
                "options": {
                    "hint": self.vari[0].REFRESH,
                    "icon": "refresh",
                    "onClick": () => {
                        self.refreshData();
                    }
                }
            };
            e.toolbarOptions.items.push(mr);
            //Add pivot grid button
            activatePivotGrid(e, self.vari[0], self.pivotGridConfig, self.dmListGridData);
        };
        return gridConfig;
    }

    ourInitGridStateStoring(gridContainer, genericConfigName) {
        let config = {
            "enabled": true,
            "savingTimeout": 5000,
            "type": 'custom',
            "customLoad": () => {
                return this.dataService.getGridLayout(this.getUser(), genericConfigName, null);
            },
            "customSave": (e) => {
                for (let additionalColumn of this.additionalColumns) {
                    for (let i = e.columns.length - 1; i >= 0; i--) {
                        if (additionalColumn.dataField === e.columns[i].dataField) {
                            e.columns.splice(i, 1);
                        }
                    }
                }
                return this.dataService.setGridLayout(this.getUser(), genericConfigName, null, e);
            }
        };
        return config;
    }

    loadDmListGrid(params) {
        this.domain.lastQuery = params;
        var self = this;
        //params = {}; //TODO - Remove
        if (params) {
            this.dmListGridData = this.dataService.queryDmDocument(params)
                .then(data => {
                    $log.info('loadDmListGrid Received: ', data);
                    if (data.data.message) {
                        self.$state.go('error', { "data": data.data.message });
                    } else {
                        self.dmListGridData = data.data.resultList ? data.data.resultList : [];
                        self.pivotGridConfig = updatePivotGridConfig(self.dmListGridData);
                        self.mapSource = new DevExpress.data.DataSource({
                            "store": self.dmListGridData,
                            "paginate": false
                        });
                        self.domain.dmResults = data.data.resultList;
                        self.domain.currentRecordIndex = 0;
                        self.firstLoad = true;
                        self.repaintGrid = true;
                        if(data.data.resultList && data.data.resultList.length == 1) {
                            //this.listGridSelect(data.data.resultList[0]);
                        }
                    }
                    $log.info('RESULTS: ', data);
                });
        }
    }

    
    changeSelectedRow() {
        let dataGrid = getGridInstance(this.dmListGridContainer);
        dataGrid.selectRows(this.domain.selectedListRow, false);
        this.scrollToSelectedListRow(dataGrid, this.domain.currentDmRecordIndex);
    }

    // www.devexpress.com/Support/Center/Question/Details/T501746/dxdatagrid-how-to-scroll-to-the-selected-row-on-another-page
    scrollToSelectedListRow(dataGrid, rowIndex) {
        if (rowIndex >= 0) {
            let pgSize = dataGrid.pageSize();
            let pageIndex = Math.floor(rowIndex / pgSize);
            if (pageIndex !== dataGrid.pageIndex()) {
                dataGrid.pageIndex(pageIndex);
            }
        }
    }

    listGridSelect(rowData) {
        $log.info('listGridSelect', rowData);
        if (rowData) {

            self = this;
            this.domain.currentDmRecordIndex = this.domain.dmResults.indexOf(rowData);
            this.domain.selectedListRow = this.domain.dmResults[this.domain.currentDmRecordIndex];
            self.domain.setSelectedListRow(rowData);
            self.changeSelectedRow();

            self.domain.clearDmData();

            let request = {
                "dmsn": rowData.dmsn,
                "rowBu": rowData.businessUnit,
                "businessUnit": self.userData.businessUnit,
            };
            this.dataService.getDmRecord(request)
                .then(data => {
                    if (!data.message || data.messageType === 'INFO') {
                        self.domain.setDmData(data.data);
                        // super.setHeaderInfo(data.data.chRecord, this.parentScope);
                        // this.domain.setChType(data.data.chRecord.chType);
                        // if (navigateToPage) {
                        //     self.navigateToIdentificationTab(rowData);
                        // }
                        console.log(self.domain.dmData)
                    }
                });
        }
    }


   
}

export default dmListController;