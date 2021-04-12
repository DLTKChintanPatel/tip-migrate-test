// LINT_TAG 311E7BD8A26A03DC145477762D9B6438F23F18CF4E96B6AE0E86E3DA5DB1585C
'use strict';
import $log from 'hlog';
import AllocationStatusController from '../allocationStatus.controller';
import GridController from './../../../grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    activatePivotGrid,
    updatePivotGridConfig,
    gridDoubleClick
} from './../../../grid/grid.controller';

class AllocationStatusListController extends AllocationStatusController {
    constructor(allocationStatusListService, dataService, $state, allocationStatusDomain, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService) {
        super("allocationStatusList", allocationStatusListService, dataService, $state, $timeout, allocationStatusDomain, $stateParams, $q, $scope, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.allocationStatusListService = allocationStatusListService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.allocationStatusGridContainer = this.enums.ALLOCATION_STATUS_GRID_CONTAINER;//this.enums.COUNTRY_CODE_GRID_CONTAINER;
        this.allocationStatusGridGenericName = this.enums.ALLOCATION_STATUS_GRID_GENERIC_NAME;
        let self = this;
        this.allocationStatusGridData = [];
        $scope.$on('ALLOCATION_STATUS_RECORD_CHANGED', function (event, arg) {
            self.loadData();
            self.changeSelectedRow();
        });
        $scope.$on('DELETE_DATA', function (event, arg) {
            self.changeSelectedRow();
        });

        $scope.$on( 'LANGUAGE_READY', function () {
            self.vari = self.dataService.returnLanguage();
        } );

        this.mapSource = new DevExpress.data.DataSource({
            "store":    this.domain.originalGridData.slice(),
            "paginate": false
        });

        this.loadData();
    }

    loadData() {
        if (this.domain.originalGridData.length == 0) {
            this.queryData().then(d => {
                this.domain.originalGridData = d;
                if (this.domain.originalGridData) {
                    this.allocationStatusGridData = this.domain.originalGridData;
                } else {
                    this.allocationStatusGridData = [];
                }
                this.allocationStatusGridConfig = this.getListGridConfig(this);
            });
        } else {
            this.allocationStatusGridData = this.domain.originalGridData;
            this.allocationStatusGridConfig = this.getListGridConfig(this);
        }
    }

    changeSelectedRow() {
        // let dataGrid = getGridInstance(this.allocationStatusGridContainer);
        // dataGrid.selectRows(this.domain.currentSelectedRecord, false);

        let dataGrid = getGridInstance(this.allocationStatusGridContainer);
        let key = {
            'allocStatus':  this.domain.currentSelectedRecord.allocStatus,
            'businessUnit': this.domain.currentSelectedRecord.businessUnit
        };
        dataGrid.selectRows(key, false);
        dataGrid.option('focusedRowIndex', dataGrid.getRowIndexByKey(key));

        this.domain.setBrowseModeBtnState();
    }

    getListGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.allocationStatusListService.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.height = 500;
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results'
        };
        gridConfig.keyExpr = [ 'allocStatus', 'businessUnit' ];
        gridConfig.focusedRowEnabled = true;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            let dataGrid = getGridInstance(self.allocationStatusGridContainer);

            if (this.domain.originalGridData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;

                let lastSelectedRow = self.domain.currentSelectedRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes(0);
                    e.component.option(0);
                    self.allocationStatusRowData = e.component.getSelectedRowsData()[0];
                    if (self.allocationStatusRowData) {
                        this.domain.currentSelectedRecord = self.allocationStatusRowData;
                    }
                } else if (lastSelectedRow) {
                    this.changeSelectedRow();
                }

                self.mapSource.filter(filter ? filter : null);
                self.mapSource.sort(sortOptions ? sortOptions : null);

                self.domain.currentAllocationStatusGridResults = this.domain.originalGridData;//self.mapSource.store()._array;

                if (filter || sortOptions) {
                    self.mapSource.load()
                        .done(function (items) {
                            $log.info('My filtered datasource', items);
                            self.domain.currentAllocationStatusGridResults = items;
                            if (!self.domain.firstLoad) {
                                const newCurrentRecordIndex = items.indexOf(self.domain.currentSelectedRecord);
                                if (newCurrentRecordIndex === -1) {
                                    self.domain.currentRecordIndex = 0;
                                    self.setRecord(self.domain.currentAllocationStatusGridResults[self.domain.currentRecordIndex]);
                                    self.changeSelectedRow();
                                } else {
                                    self.domain.currentRecordIndex = newCurrentRecordIndex;
                                }
                            } else {
                                self.domain.firstLoad = false;
                            }
                        });
                }
            }
            this.domain.setBrowseModeBtnState();
        };

        gridConfig.stateStoring = initGridStateStoring(self, self.allocationStatusGridContainer, self.allocationStatusGridGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.allocationStatusGridContainer, self.allocationStatusGridGenericName, self.gridConfigList, self.vari[0]);
        };

        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.clearDomainFlags();
                    this.$state.go('app.codemaintenance.allocationstatus.allocationstatusformview');
                } else {
                    this.domain.currentSelectedRecord = e.data;
                    this.checkDifferentBusinessUnit(this.domain.currentSelectedRecord);
                    this.domain.currentRecordIndex = this.domain.originalGridData.indexOf(e.data);
                    this.changeSelectedRow();
                }
            }
        };
        return gridConfig;
    }

    clearQuery() {
        $log.info( 'clearQuery' );
        this.domain.queryData = {
            "active": true
        };
    }

    queryData() {
        $log.info( 'queryData' );

        let params = {
            'rStatus':      "A",
            'businessUnit': this.userData.businessUnit
        };

        return this.allocationStatusListService.getAllocationStatusList(params)
            .then( data => {
                $log.info( 'allocationStatusList: ', data );
                if ( data.message ) {
                    let warningMessage = data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let modifiedData;
                    if (data.allocationStatusList != null) {
                        modifiedData = data.allocationStatusList.map(row => {
                            //row.dateModifiedValue = this.dateToFrmtDateDetailed(row.dateModified);
                            row.preventMaterialUsage = (row.preventMaterialUsage == 'T') ? true : false;
                            row.defaultForNewAlloc = (row.defaultForNewAllocation == 'T') ? true : false;
                            row.revisedAt = this.dateToFrmtDateDetailed(row.authoredAt);
                            row.revisedBy = row.author;
                            return row;
                        });
                    }

                    this.domain.originalGridData = modifiedData;
                    this.domain.currentAllocationStatusGridResults = modifiedData;
                    this.domain.isDefaultNewCheckBoxReadOnly = data.isDefaultNewAllocInParent == "T" ? true : false;
                    if (this.domain.currentRecordIndex == null)
                        this.domain.currentRecordIndex = 0;
                    //this.domain.currentSelectedRecord = null;
                    return modifiedData;
                    //this.$state.go('app.codemaintenance.countrycode.countrycodelist');
                }
            } );
    }
}

export default AllocationStatusListController;
