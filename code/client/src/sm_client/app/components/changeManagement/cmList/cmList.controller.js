// LINT_TAG D7C6795FB70C598802C6F1AEDF28E948FB64C1D8BC296D3C4E510C1D6FE8A715
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, getAllSortOptions, gridDoubleClick, activatePivotGrid, updatePivotGridConfig } from '../../grid/grid.controller';
import ChangeManagementController from '../changeManagement.controller';

class CmListController extends ChangeManagementController {
    constructor(cmListService, dataService, changeManagementDomain, changeManagementService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService, notificationService, cmTypeDomain) {
        super('cmList', dataService, changeManagementDomain, changeManagementService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService, notificationService, cmTypeDomain);

        if ($stateParams.data) {
            this.passedQuery = $stateParams.data.params;
            $log.info("passedQuery: ", this.passedQuery);
        }

        this.cmListService = cmListService;
        this.cmListGridContainer = this.enums.CM_PROCESS_LIST_GRID_CONTAINER;
        this.cmListGenericName = this.enums.CM_PROCESS_LIST_GRID_GENERIC_NAME;
        this.pivotGridContainer = this.enums.CM_LIST_PIVOT_CONTAINER;
        this.pivotGridGenericName = this.enums.CM_LIST_PIVOT_GENERIC_NAME;
        this.loadPivotGrid = true;
        this.cmListgridCanEdit = false;
        this.firstLoad = true;
        this.mapSource = null;
        this.filter = null;
        this.sortOptions = null;

        this.autoload = ((this.domain.currentGridResults && this.domain.currentGridResults.length > 0) || this.passedQuery) ? false : true;

        this.addCol = {
            "showDetail": {
                "display": true,
                "label":   'SHOW_DETAIL',
                "val":     this.domain.showDetail
            }
        };

        this.queryArg = {
            "queryType":    'CM',
            "accessName":   '',
            "useDefault":   true,
            "loadFunction": this.loadCmList,
            "autoLoad":     this.autoload,
            "ctx":          this,
            "addCol":       this.addCol
        };

        var self = this;

        $scope.$on('tip:logout', () => {
            $log.info("cmList tip:logout");
            self.removeOrAddListeners(false);
            var doLogout = self.cleanup("tip:logout");
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                self.logout(true);
            } else {
                self.springlogout();
            }
        });

        if (this.vari) {
            this.cmListGridConfig = this.getListGridConfig(this.vari);
        } else {
            $scope.$on('LANGUAGE_READY', function () {
                self.vari = self.dataService.returnLanguage();
                self.cmListGridConfig = self.getListGridConfig(self.vari);
            });
        }

        if (this.passedQuery) {
            this.loadCmList(this.passedQuery);
            this.passedQuery = null;
        } else if (this.domain.currentGridResults && this.domain.currentGridResults.length > 0) {
            this.createMapSource();
            this.timeout(() => {
                this.buildAdditionalGridColumns(this);
                this.addOrRemoveDetailColumns(this);
            }, 0);
        } else {
            this.refreshData();
        }

        $scope.$on('SEND_QB_PREP', function () {
            $log.info("Broadcast for prep_querybuilder");
            $scope.$broadcast("PREP_QUERYBUILDER", self.queryArg);
        });

        $scope.$on(this.BROADCAST_MESSAGES.CM_RECORD_CHANGED, () => {
            self.changeSelectedRow(false);
            this.subscribeForRecordLockNotification();
        });

        if (this.domain.currentGridResults && this.domain.currentGridResults.length > 0 && this.domain.selectedCmListRow) {
            this.setCurrentRecord(this.domain.selectedCmListRow);
        }

        this.domain.currentTab = this.name;

        this.timeout(() => {
            this.setPivotGridConfig();
        }, 100);
    }

    createMapSource() {
        this.sortOptions = null;
        this.filter = null;
        this.firstLoad = true;

        this.mapSource = new DevExpress.data.DataSource({
            "store":    this.domain.originalCmGridData.slice(),
            "paginate": false
        });
        this.domain.currentGridResults = this.mapSource.store()._array.slice();
    }

    getListGridConfig(vari) {
        let self = this;
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.cmListService.getListGridColumns(vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.selection = {
            "mode": 'multiple'
        };
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results'
        };
        gridConfig.scrolling = {
            "mode": 'virtual'
        };
        gridConfig.paging = {
            "enabled":  false,
            "pageSize": 8
        };
        gridConfig.height = 500;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            e.component.beginUpdate();
            superOnContentReady(e, true);

            if (self.domain.originalCmGridData.length > 0) {
                if (self.firstLoad) {
                    self.firstLoad = false;
                    if (!angular.equals(self.domain.gridSettings, {})) {
                        self.domain.gridSettings.selectedRowKeys = [];
                        e.component.state(self.domain.gridSettings);
                    }
                    let selectedKeys = e.component.getSelectedRowKeys();
                    if (selectedKeys.length == 0 && self.domain.selectedCmListRow == null) {
                        self.domain.selectedCmListRow = self.domain.currentGridResults[0];
                    }
                    self.domain.currentCmRecordIndex = self.domain.currentGridResults.findIndex(row => {
                        return (
                            row.cmsn == self.domain.selectedCmListRow.cmsn &&
                            row.businessUnit == self.domain.selectedCmListRow.businessUnit
                        );
                    });
                    if (self.domain.currentCmRecordIndex >= 0) {
                        self.setCurrentRecord(self.domain.selectedCmListRow);
                    }
                }

                let newFilter = e.component.getCombinedFilter();
                let newSortOptions = getAllSortOptions(e.component);

                let isFilterOrSortChanged = self.isNewFilterOrSortApplied(self.filter, newFilter, self.sortOptions, newSortOptions);

                if (isFilterOrSortChanged) {
                    self.filter = newFilter;
                    self.sortOptions = newSortOptions;
                    self.mapSource.filter(self.filter ? self.filter : null);
                    self.mapSource.sort(self.sortOptions ? self.sortOptions : null);

                    self.mapSource.load().done((items) => {
                        $log.info('My filtered datasource', items);
                        self.domain.currentGridResults = items;
                        self.setRecordAfterSortOrFilterChanged();
                    });
                }
            }

            self.domain.gridSettings = e.component.state();
            e.component.endUpdate();
        };

        gridConfig.onSelectionChanged = (e) => {
            if (e.selectedRowsData.length > 0) {
                self.domain.allSelectedCmListRows = e.selectedRowsData;
                self.domain.selectedCmListRow = e.selectedRowsData[0];
                self.domain.currentCmRecordIndex = self.domain.currentGridResults.findIndex(row => row.cmsn == e.selectedRowsData[0].cmsn && row.businessUnit == e.selectedRowsData[0].businessUnit);
            } else {
                self.clearGridSelection();
            }
        };

        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    self.getDataAndGo(e.data);
                } else {
                    self.setCurrentRecord(e.data);
                    if (self.userData.restrictSupplier) {
                        self.getDefaultContacts(e.data);
                    }
                }
            }
        };
        gridConfig.stateStoring = initGridStateStoring(this, this.cmListGridContainer, this.cmListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.cmListGridContainer, self.cmListGenericName, self.gridConfigList, self.vari[0], false, gridConfig.columns);
            //Add refresh button
            let mr = {
                "location": "after",
                "widget":   "dxButton",
                "options":  {
                    "hint":    self.vari[0].REFRESH,
                    "icon":    "refresh",
                    "onClick": function () {
                        self.refreshData();
                    }
                }
            };
            e.toolbarOptions.items.push(mr);

            // Add pivot grid button
            activatePivotGrid(e, self.vari[0], self.findFormLoaded, self.pivotGridContainer);
        };
        return gridConfig;
    }

    changeSelectedRow(preserve) {
        let dataGrid = getGridInstance(this.cmListGridContainer);
        if (dataGrid) {
            if (this.domain.allSelectedCmListRows && this.domain.allSelectedCmListRows.length > 1) {
                dataGrid.selectRows(this.domain.allSelectedCmListRows, preserve);
            } else {
                dataGrid.selectRows(this.domain.selectedCmListRow, preserve);
            }
            this.timeout(() => {
                this.scrollToSelectedListRow(dataGrid, this.domain.currentCmRecordIndex);
            }, 300);
        }
    }

    clearGridSelection() {
        this.domain.currentCmRecordIndex = -1;
        this.domain.selectedCmListRow = null;
        let dataGrid = getGridInstance(this.cmListGridContainer);
        if (dataGrid) {
            let selectedKeys = dataGrid.getSelectedRowKeys();
            dataGrid.deselectRows(selectedKeys);
        }
    }

    clearSortAndFilter() {
        let dataGrid = getGridInstance(this.cmListGridContainer);
        if (dataGrid) {
            this.domain.gridSettings = {};
            dataGrid.clearSorting();
            dataGrid.clearFilter();
            this.flashSelectedGridConfig(this.cmListGridContainer, this);
        }
    }

    setRecordAfterSortOrFilterChanged() {
        this.domain.currentCmRecordIndex = this.domain.currentGridResults.findIndex(row => {
            return (
                row.cmsn == this.domain.selectedCmListRow.cmsn &&
                row.businessUnit == this.domain.selectedCmListRow.businessUnit
            );
        });
        if (this.domain.currentCmRecordIndex == -1) {
            if (this.domain.currentGridResults.length > 0) {
                this.domain.currentCmRecordIndex = 0;
                this.domain.selectedCmListRow = this.domain.currentGridResults[0];
            } else {
                this.clearGridSelection();
            }
        }
        this.setCurrentRecord(this.domain.selectedCmListRow);
    }

    getDataAndGo(record) {
        this.getCmData(record).then(data => {
            $log.info('Received Selected Row Data: ', data);
            if (data.message) {
                this.showWarningMessage(data.message);
            } else if (data) {
                this.domain.currentCmRecordIndex = this.domain.currentGridResults.indexOf(record);
                if (this.domain.currentCmRecordIndex == -1) {
                    if (this.domain.currentGridResults.length > 0) {
                        this.domain.currentCmRecordIndex = 0;
                    }
                }
                this.domain.selectedCmListRow = this.domain.currentGridResults[this.domain.currentCmRecordIndex];
                this.setCmDataInScreen(data);
                this.navigateToIdentification();
            }
        });
    }

    loadCmList(params) {
        this.domain.currentCmRecordIndex = 0;
        this.domain.query = params;
        params.showDetail = this.queryArg.addCol.showDetail.val;
        params.supplierSiteCodeMap = this.userData.supplierSiteCodeMap;
        this.cmListService.queryCmList(params).then(data => {
            $log.info('loadCmList Received: ', data);
            if (data.message) {
                this.showWarningMessage(data.message);
            } else {
                this.pivotGridConfig = {};
                this.loadPivotGrid = false;
                this.clearGridSelection();
                this.clearSortAndFilter();

                $log.info("loadCmList.messageType: " + data.messageType);
                this.domain.originalCmGridData = data.cmResultDTOList ? data.cmResultDTOList : [];

                this.buildAdditionalGridColumns(this);
                this.createMapSource();

                this.domain.setHeaderInfo(this.domain.selectedCmListRow);

                if (this.domain.originalCmGridData.length == 1 && params.previewQuery != true) {
                    this.domain.currentGridResults = angular.copy(this.domain.originalCmGridData);
                    this.domain.currentCmRecordIndex = 0;
                    this.domain.selectedCmListRow = this.domain.originalCmGridData[0];
                    this.getDataAndGo(this.domain.selectedCmListRow);
                }

                this.timeout(() => {
                    this.loadPivotGrid = true;
                    this.setPivotGridConfig();
                }, 100);
            }
            if (params.showDetail != this.domain.showDetail) {
                this.domain.showDetail = params.showDetail;
                this.addOrRemoveDetailColumns(this);
            }
        });
    }

    refreshData() {
        if (this.domain.query) {
            this.queryArg.autoLoad = false;
            let params = this.domain.query;
            this.loadCmList(params);
        }
    }

    setPivotGridConfig() {
        let columns = this.buildAdditionalGridColumns();
        this.pivotGridConfig = updatePivotGridConfig(this.domain.originalCmGridData, this.pivotGridContainer, this, this.gridConfigList, this.pivotGridGenericName, columns);
        this.pivotGridConfig.stateStoring = initGridStateStoring(this, this.pivotGridContainer, this.pivotGridGenericName);
        this.pivotGridConfig.pivotgridcontainer = this.pivotGridContainer;
        this.pivotGridConfig.stategenericname = this.pivotGridGenericName;
    }

    buildAdditionalGridColumns() {
        let dataGrid = getGridInstance(this.cmListGridContainer);
        let columns = this.cmListService.getListGridColumns(this.vari[0]);

        let additionalColumns = this.getAdditionalGridColumns(dataGrid, this.domain.originalCmGridData, columns, []);
        return additionalColumns;
    }

    addOrRemoveDetailColumns(self) {
        let dataGrid = getGridInstance(self.cmListGridContainer);
        let columns = self.cmListService.getListGridColumns(self.vari[0]);
        if (this.domain.showDetail) {
            columns = columns.concat(self.cmListService.getDetailColumns(self.vari[0]));
        }

        let state = dataGrid.state();
        dataGrid.option("columns", columns);
        dataGrid.state(state);
        dataGrid.refresh();
    }
}

export default CmListController;
