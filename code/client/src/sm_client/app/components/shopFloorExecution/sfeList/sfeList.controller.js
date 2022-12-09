// LINT_TAG F6BE59BA4B1C5525F1BCCB675CDCA129C648AEEEB4EB4262D736FC95EF202CA
'use strict';
import $log from 'hlog';
import ShopFloorExecutionController from '../shopFloorExecution.controller';
import GridController from '../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, gridDoubleClick } from '../../grid/grid.controller';
import { defaultSFEQueryPopup, openSFEQueryPopup } from '../../common/sfeQueryPopup/sfeQueryPopup.controller';
import { setupConditionFormat, openConditionFormat } from '../../common/conditionFormat/conditionFormat.controller';
import { hideFirstPane } from '../../splitter/splitter';
import moment from 'moment';
import lodash from 'lodash';
class SfeListController extends ShopFloorExecutionController {
    constructor(sfeListService, dataService, $state, shopfloorexecutiondomain, $stateParams, $q, $scope, $location, $timeout, tcDetailService, notificationService, $compile, $interval) {
        super('sfeList', dataService, shopfloorexecutiondomain, sfeListService, $state, $stateParams, $q, $scope, $timeout, tcDetailService, notificationService);
        $log.info("sfeList");
        this.myScope = $scope;
        this.scope = $scope;
        this.timeout = $timeout;
        this.hideSideBar();
        this.location = $location;
        this.$compile = $compile;
        this.$interval = $interval;
        this.fromState = $stateParams.fromState;
        this.formattingConditions = [];
        this.sfeListService = sfeListService;
        angular.element(document).ready(function () {
            hideFirstPane('ShopFloorSplitter');
        });
        this.parentScope = $scope.$parent.$parent.vm;
        super.disableSubMenu(this.parentScope);

        this.sfeListgridCanEdit = false;

        this.loadFunction = this.executeQuery;
        this.clickTimer = null;
        this.domain.tab = 'LST';
        this.domain.listQuery = {
            "loadFunction":    this.executeQuery,
            "refreshFunction": this.refreshData,
            "context":         this
        };
        this.domain.fullScreenDisable = true;
        this.domain.stepsToDisable = [];
        this.domain.stepsToColorGroups = [];
        let self = this;
        $scope.$on('tip:logout', () => {
            $log.info("sfeList tip:logout");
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

        let queryParams = lodash.get($stateParams, "data.params", null);
        // Previous grid data needs to be cleared when $stateParams has new query
        if (queryParams) {
            this.domain.clearInfoWo();
        }
        this.vari = this.dataService.returnLanguage();
        if (this.vari) {
            this.conditionOperatorList = [
                { "operator": 'lessThan', "name": this.vari[0].NUMERIC_LESS_THAN },
                { "operator": 'greaterThan', "name": this.vari[0].NUMERIC_GREATER_THAN },
                { "operator": 'lessThanOrEqual', "name": this.vari[0].NUMERIC_LESS_OR_EQUAL },
                { "operator": 'greaterThanOrEqual', "name": this.vari[0].NUMERIC_GREATER_OR_EQUAL }
            ];
            let origQueryType = this.domain.getQueryType();
            this.domain.setQueryType("SFE_WO");
            this.domain.infoWO.gridConfig = this.listGetGridConfig(this, "SFE_WO");
            this.domain.setQueryType("SFE_TI");
            this.domain.infoTI.gridConfig = this.listGetGridConfig(this, "SFE_TI");
            this.domain.setQueryType("SFE_WO_ROUTE");
            this.domain.infoWORoute.gridConfig = this.listGetGridConfig(this, "SFE_WO_ROUTE");
            this.domain.setQueryType(origQueryType);
        } else {
            $scope.$on('LANGUAGE_READY', function () {
                self.conditionOperatorList = [
                    { "operator": 'lessThan', "name": self.vari[0].NUMERIC_LESS_THAN },
                    { "operator": 'greaterThan', "name": self.vari[0].NUMERIC_GREATER_THAN },
                    { "operator": 'lessThanOrEqual', "name": self.vari[0].NUMERIC_LESS_OR_EQUAL },
                    { "operator": 'greaterThanOrEqual', "name": self.vari[0].NUMERIC_GREATER_OR_EQUAL }
                ];
                self.vari = self.dataService.returnLanguage();
                let origQueryType = self.domain.getQueryType();
                self.domain.setQueryType("SFE_WO");
                self.domain.infoWO.gridConfig = self.listGetGridConfig(self, "SFE_WO");
                self.domain.setQueryType("SFE_TI");
                self.domain.infoTI.gridConfig = self.listGetGridConfig(self, "SFE_TI");
                self.domain.setQueryType("SFE_WO_ROUTE");
                self.domain.infoWORoute.gridConfig = self.listGetGridConfig(self, "SFE_WO_ROUTE");
                self.domain.setQueryType(origQueryType);
            });
        }

        super.subMenuDisableAll(this.parentScope);

        $scope.$on('QUERYPOP_READY', function (event, val) {
            $log.info("QUERYPOP_READY: ", event, val);
            let runDefault = 'F';
            //TODO
            if (self.domain.current.gridData.length > 0) {
                self.parentScope.sfSessionVarsPromise.then(function () {
                    self.clockStatePromise.then(function () {
                        self.domain.setQueryType("SFE_WO");
                        defaultSFEQueryPopup(self, runDefault);
                    });
                });
            } else {
                self.parentScope.sfSessionVarsPromise.then(function () {
                    self.clockStatePromise.then(function () {
                        $log.info("QUERYPOP_READY: inside thens");
                        let clock = self.domain.sfeClockState;
                        if (clock && clock.transactType === "O") {
                            runDefault = 'T';
                            // override queryType pref if default query or machine query
                            if (val[0] == 'T') {
                                self.domain.setQueryType("SFE_WO");
                            }
                            if (val[2] == 'T' || val[1] == 'T') {
                                self.domain.setQueryType("SFE_TI");
                            }
                            if (val[2] == 'F' && val[1] == 'F') {
                                self.domain.setQueryType("SFE_WO");
                            }
                        } else if (clock && clock.transactType === "I") {
                            // Run query to get work order info and operation info and nav to instructions
                            //TODO
                            self.gotoClockedInTask(self);
                        } else {
                            runDefault = 'T';
                            // override queryType pref if default query or machine query
                            if (val[0] == 'T') {
                                self.domain.setQueryType("SFE_WO");
                            }
                            if (val[2] == 'T' || val[1] == 'T') {
                                self.domain.setQueryType("SFE_TI");
                            }
                            if (val[2] == 'F' && val[1] == 'F') {
                                self.domain.setQueryType("SFE_WO");
                            }
                        }
                        defaultSFEQueryPopup(self, runDefault);
                    });
                });
            }
            if (self.domain.reloadExistingGridData) {
                self.domain.reloadExistingGridData = false;
                if (!self.objectIsEmpty(self.domain.current.lastQuery)) {
                    self.executeQuery(self.domain.current.lastQuery);
                }
            }
        });

        $scope.$on('SFE_RECORD_CHANGED', function () {
            self.changeSelectedRow();
        });

        $scope.$on('GROUP_MANAGEMENT_MODAL_CLOSED', function () {
            self.refreshData();
        });

        $scope.$on('CONDITIONFORMAT_READY', function (event, val) {
            $log.info("CONDITIONFORMAT_READY: ", event, val);
            setupConditionFormat(self, "SN");
        });
        if (this.$state.previousState && !this.$state.previousState.name.includes("app.shopfloorexecution") && !this.objectIsEmpty(this.domain.current.lastQuery)) {
            this.domain.reloadExistingGridData = true;
        }

        super.activate();

        this.getCurrentDate();

        if ($stateParams.data) {
            let params = $stateParams.data.params;
            let queryType = this.domain.getQueryType();
            this.domain.current.lastQuery = params;
            if (queryType === 'SFE_WO') {
                this.domain.infoWORoute.lastQuery = params;
            }
            this.domain.QEChoice = params.QEChoice;
            this.qeQueryBegin(true, params);
        }
    }

    getCurrentDate() {
        this.dataService.getCurrentDBTime().then(data => {
            if (data.message) {
                this.currentDate = new Date();
            } else {
                this.currentDate = moment(data.data.currentDate, "MM/DD/YYYY HH:mm:ss.SSS").toDate();
            }
        });
    }

    getTcmImSetup(e)  {
        let params = {
            "securityGroup": this.userData.securityGroup,
            "businessUnit":  this.userData.businessUnit,
            "moduleType":    'TCM'
        };
        let self = this;
        this.dataService.getModuleSetupData(params).then(result => {
            let data = result.data;
            if (data) {
                self.domain.moduleSetup = data.tcmPwadmin.conditionalFormattingAllowance;

                if (data.tcmPwadmin) {
                    self.timeout(()=>{
                        e.component.option({
                            "disabled": !self.domain.moduleSetup
                        });
                    }, 0);
                } else {
                    self.timeout(()=>{
                        e.component.option({
                            "disabled": false
                        });
                    }, 0);
                }
            }
        });
    }

    gotoClockedInTask(self) {
        let clock = self.domain.sfeClockState;
        // run main query
        let params = {};
        let tempCondition = {};
        let crit = [ tempCondition ];
        params.queryType = "SFE_WO";
        tempCondition.columnValue = "165";
        tempCondition.operationValue = "1";
        tempCondition.criteriaValue = [ clock.workOrder ];
        if (self.domain.current.queryType !== "SFE_WO" || self.domain.current.queryType !== "SFE_WO_ROUTE") {
            self.domain.setQueryType("SFE_WO");
            self.saveSessionVars();
        }
        let q = {
            "conditions": crit
        };
        params.conditions = JSON.stringify(q);

        self.executeQuery(params);

        self.queryResultPromise.then(function () {
            if (self.domain.current.gridData && self.domain.current.gridData.length > 0) {
                // run operations
                let rowData = self.domain.current.gridData[0];
                let promise = super.setSelectedWorkOrderData(rowData, self.parentScope, false, 0);

                promise.then(function () {
                    self.parentScope.opListResPromise.then(function () {
                        if (self.domain.originalOperationGridData && self.domain.originalOperationGridData.length > 0) {
                            // set selected operation to match clock
                            let found = false;
                            for (let i = 0; i < self.domain.originalOperationGridData.length; i++) {
                                let opData = self.domain.originalOperationGridData[i];
                                if (opData.operationCode === clock.operationCode &&
                                    opData.stepOrder === clock.stepOrder &&
                                    opData.stepOrderSub == clock.stepOrderSub) {
                                    super.setCurrentOperation(opData, self.parentScope);
                                    found = true;
                                    break;
                                }
                            }
                            // go to instructions
                            if (found) {
                                self.navigateToInstructionTab(rowData);
                            }
                        }
                    });
                });
            }
        });
    }

    listGetGridConfig(self, queryType) {
        this.domain.current.mapSource = new DevExpress.data.DataSource({
            "store":    this.domain.current.gridData,
            "paginate": false
        });

        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        if (queryType === 'SFE_TI') {
            gridConfig.columns = self.sfeListService.getListGridColumnsTI(self.vari[0]);
        } else if (queryType == 'SFE_WO_ROUTE') {
            gridConfig.columns = self.sfeListService.getListGridColumnsWORoute(self.vari[0]);
        } else {
            if (self.domain.current.showRouteOperations && self.domain.current.gridColumns) {
                gridConfig.columns = self.domain.current.gridColumns;
            } else {
                gridConfig.columns = self.sfeListService.getListGridColumnsWO(self.vari[0]);
            }
        }

        if (queryType != 'SFE_TI') {
            gridConfig.selection = {
                "mode": 'multiple'
            };
        }

        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": 'virtual'
            // "mode": 'infinite'
        };
        gridConfig.height = 700;
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results',
        };
        gridConfig.filterRow = {
            "visible": 'true'
        };
        // gridConfig.filterPanel = {
        //     "visible": 'true'
        // };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            superOnContentReady(e);
            let gridContainer = (queryType === 'SFE_TI' ? self.domain.infoTI.gridController : queryType === 'SFE_WO_ROUTE' ? self.domain.infoWORoute.gridController : self.domain.infoWO.gridController);
            $log.info("gridContainer: " + gridContainer);
            var dataGrid = getGridInstance(gridContainer);

            if (self.domain.current.gridData.length > 0) {
                // super.enableSerialNumbers(self.parentScope);
                // super.enableViewTime(self.parentScope);

                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;

                var lastSelectedRow = self.domain.current.recordIndex;
                var keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && lastSelectedRow == null) {
                    e.component.selectRowsByIndexes(0);
                    self.sfeRowData = e.component.getSelectedRowsData(0)[0];
                    super.setSelectedWorkOrderData(self.sfeRowData, self.parentScope, false, 0);
                } else if (lastSelectedRow >= 0) {
                    let currentSelectedRow = self.domain.current.gridData.indexOf(keys[0]);
                    //Select only if currently not selected
                    if ( lastSelectedRow != currentSelectedRow) {
                        e.component.selectRowsByIndexes(lastSelectedRow);
                        self.sfeRowData = e.component.getSelectedRowsData(0)[0];
                        super.setSelectedWorkOrderData(self.sfeRowData, self.parentScope, false, 0);
                    }
                }

                self.domain.current.mapSource.filter(filter ? filter : null);
                self.domain.current.mapSource.sort(sortOptions ? sortOptions : null);

                self.domain.setCurrentGridResults(self.domain.current.mapSource.store()._array);

                if (filter || sortOptions) {
                    self.domain.current.mapSource.load()
                        .done(function (items) {
                            $log.info('My filtered datasource', items);
                            self.domain.setCurrentGridResults(items);
                            if (self.domain.showGroupOperationList) {
                                self.deselectFilteredOutRows();
                            }
                            if (!self.firstLoad) {
                                self.domain.current.recordIndex = 0;
                                // self.setRecord((self.domain.getCurrentGridResults()[self.domain.current.recordIndex]), self.parentScope);
                                //self.changeSelectedRow();
                            } else {
                                self.firstLoad = false;
                            }
                        });
                }
            } else {
                if (lastSelectedRow) {
                    e.component.selectRowsByIndexes(lastSelectedRow);
                } else {
                    //when there is no item in the grid and no selected row
                    //headers field should be cleared
                    self.sfeRowData = null;
                    super.setSelectedWorkOrderData(self.sfeRowData, self.parentScope, false, 0);
                    let columnCount = dataGrid.columnCount();
                    let hiddenColumns = [];
                    let i;
                    dataGrid.beginUpdate();
                    for (i = 0; i < columnCount; i++) {
                        dataGrid.columnOption(i, 'selectedFilterOperation', undefined);
                        dataGrid.columnOption(i, 'sortOrder', undefined);
                        dataGrid.columnOption(i, 'filterValue', undefined);
                    }
                    dataGrid.endUpdate();
                }
            }
            // if there is only 1 work order, and that work order does not have any operations
            // if ( self.domain.current.gridData.length == 1 && !( self.domain.selectedWorkOrderData && self.domain.selectedWorkOrderData.routeReleased == "T" ) ) {
            //     $log.info( 'noRoutingModal' );
            //     super.noRoutingModal( self.parentScope );
            // } else {
            //     // logic value for focusing quickQuery box. is only relevant in the 'if' portion.
            //     // is used only during quickEntry query. is set to false after in noRoutingModal in shopFloorExecution.Controller
            //     self.parentScope.isQuickQueryEntry = false;
            // }
        };

        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            // if (e.key) {
            //     var rowData = e.key;
            //     super.setSelectedWorkOrderData(rowData, self.parentScope);
            // }
            // self.domain.selectedWorkOrderData = rowData;
            // self.domain.currentOperationInfo = {};
            //self.domain.current.recordIndex = self.domain.current.gridData.indexOf(e.data);
            //super.setHeaderInfo(rowData, self.parentScope);
            if (e.selectedRowsData && e.selectedRowsData.length > 0) {
                if (self.domain.showGroupOperationList) {
                    // if (e.currentSelectedRowKeys && e.currentSelectedRowKeys[0]) {
                    //     if (!self.domain.selectedGroupOperationListRows || self.domain.selectedGroupOperationListRows.length == 0
                    //         && e.currentSelectedRowKeys.length > 1) {
                    //         if (self.canSelectMultipleRowsAtaTime(e.currentSelectedRowKeys)) {
                    //             self.domain.selectedGroupOperationListRows = angular.copy(e.selectedRowsData);
                    //         } else {
                    //             e.component.selectRows([]);
                    //         }
                    //     } else {
                    //         if (self.canSelectOperationRow(e.currentSelectedRowKeys[0])) {
                    //             self.domain.selectedGroupOperationListRows = angular.copy(e.selectedRowsData);
                    //         } else {
                    //             e.component.selectRows(self.domain.selectedGroupOperationListRows);
                    //             // e.cancel = true;
                    //         }
                    //     }
                    // } else {
                    self.domain.selectedGroupOperationListRows = angular.copy(e.selectedRowsData);
                    // }
                } else {
                    if (e.selectedRowsData.length > 1) {
                        if (e.currentSelectedRowKeys && e.currentSelectedRowKeys[0]) {
                            self.domain.selectedWorkOrderData = angular.copy(e.currentSelectedRowKeys[0]);
                            e.component.selectRows(self.domain.selectedWorkOrderData);
                        }
                    } else {
                        self.doesWorkOrderHaveBatch(e.selectedRowsData[0]).then(res => {
                            if (res) {
                                self.domain.messageDialogBoxService.show(self.getVariMessage("THE_SELECTED_WORK_ORDER_HAS_ONE_OR_MORE_GROUP_ASSOCIATED_THAT_HAVE_NOT_BEEN_COMPLETED"), self.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                                    if (response == self.enums.MESSAGE_DIALOG_BOX.YES) {
                                        self.domain.selectedWoRows = e.selectedRowsData;
                                        self.scope.$emit('LAUNCH_GROUP_MANAGEMENT');
                                    } else {
                                        self.dontViewGroupRecords(e.selectedRowsData[0]);
                                    }
                                });
                            }
                        });
                    }
                }
            } else {
                if (self.domain.showGroupOperationList) {
                    self.domain.selectedGroupOperationListRows = [];
                }
            }
        };

        gridConfig.onRowClick = (e) => {
            $log.info('sfeList.onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (this.clickTimer && this.lastRowCLickedId === e.rowIndex) {
                    clearTimeout(this.clickTimer);
                    this.clickTimer = null;
                    this.lastRowCLickedId = e.rowIndex;
                    console.log('double');
                    if (e.key && e.rowType != 'group' && e.rowType != 'groupFooter') {
                        let rowData = e.key;
                        let promise1 = self.setSelectedWorkOrderData(rowData, self.parentScope, true, e.dataIndex);
                        promise1.then(result => {
                            // self.scope.$emit("SELECT_OPERATION_ROW", rowData);
                            if (result != true) {
                                self.navigateToInstructionTab(rowData);
                            }
                        });
                    }
                } else {
                    this.clickTimer = setTimeout(function () {
                        console.log('single');
                        if (e.key && e.rowType != 'group' && e.rowType != 'groupFooter') {
                            let rowData = e.key;
                            // self.scope.$emit( "SELECT_OPERATION_ROW", rowData );
                            self.setSelectedWorkOrderData(rowData, self.parentScope, true, e.dataIndex);
                        }
                    }, 350);
                }
                this.lastRowCLickedId = e.rowIndex;
            }
        };

        gridConfig.onRowRemoving = (e) => {
            $log.info('onRowRemoving', e);
        };

        gridConfig.onInitNewRow = (e) => {
            $log.info('onInitNewRow', e);
        };

        gridConfig.stateStoring = initGridStateStoring(self, self.domain.current.gridController, self.domain.current.genericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.domain.current.gridController, self.domain.current.genericName, self.domain.current.gridConfig, self.vari[0], self.qyeryButton);
            //Add search button
            if (!self.internalUserOrAdmin) {
                let mr = {
                    "location": "before",
                    "widget":   "dxButton",
                    "options":  {
                        "hint":        self.vari[0].QUERY_BUILDER,
                        "stylingMode": "contained",
                        "text":        self.vari[0].QUERY_BUILDER,
                        "type":        "default",
                        "width":       120,
                        "onClick":     function () {
                            self.openQueryPopup();
                        },
                    },
                    "style": "padding-bottom: 6px"
                };
                e.toolbarOptions.items.unshift(mr);
            }

            //Add conditional formatting icons
            if ( self.domain.getQueryType() != "SFE_TI") {
                let settings = {
                    "location": "after",
                    "widget":   "dxButton",
                    "options":  {
                        "hint":     self.vari[0].CONDITIONAL_FORMATTING,
                        "disabled": true,
                        "icon":     "fa fa-dashboard",
                        "onClick":  function () {
                            self.openConditionalFormattingModal();
                        },
                        "onInitialized": function(e) {
                            self.getTcmImSetup(e);
                        },
                    }
                };

                e.toolbarOptions.items.unshift(settings);
            }
            if ( self.domain.getQueryType() != "SFE_TI") {
                //Add checkbox for "Show route operation"
                let routeOperationCheckbox = {
                    "location": "after",
                    "widget":   "dxCheckBox",
                    "options":  {
                        "value":          self.domain.current.showRouteOperations ? self.domain.current.showRouteOperations : false,
                        "text":           self.vari[0].SHOW_ROUTE_OPERATIONS,
                        "onValueChanged": function (data) {
                            if (data.value) {
                                self.domain.setQueryType("SFE_WO_ROUTE");
                            } else {
                                if (self.domain.showGroupOp != 'T') {
                                    self.domain.setQueryType("SFE_WO");
                                }
                            }
                            self.domain.current.showRouteOperations = data.value;
                            self.refreshData();
                        }
                    }
                };
                e.toolbarOptions.items.unshift(routeOperationCheckbox);
            }
        };
        gridConfig.onRowPrepared = (e) => {
            $log.info('onRowPrepared', e);
            if (e.rowType == 'data') {
                if (e.data.partIsOnHold == 'T' || (self.domain.showGroupOperationList && e.data.associatedToGroup)) {
                    $log.info('partIsOnHold', e);
                    e.rowElement.css('background', 'red');
                } else {
                    self.formatRows(e);
                }
            }
        };
        return gridConfig;
    }

    deselectFilteredOutRows() {
        let dataGrid = getGridInstance(this.domain.current.gridController);
        if (dataGrid && lodash.size(this.domain.selectedGroupOperationListRows) > 0) {
            let selectedRowsThoseAreFilteredOut = this.domain.selectedGroupOperationListRows.filter(record => (this.domain.current.gridResults.indexOf(record)) == -1);
            if (!lodash.isEmpty(selectedRowsThoseAreFilteredOut)) {
                dataGrid.deselectRows(selectedRowsThoseAreFilteredOut);
            }
        }
    }

    openQueryPopup() {
        openSFEQueryPopup(this);
    }

    executeQuery(params) {
        let queryType = this.domain.getQueryType();
        this.domain.current.lastQuery = params;
        if (queryType === 'SFE_WO') {
            this.domain.infoWORoute.lastQuery = params;
        }
        this.domain.current.recordIndex = 0;
        this.setOriginalOperationGridData();

        super.subMenuDisableAll(this.parentScope);
        $log.info("executeQuery: " + queryType);
        let self = this;
        this.domain.allowAlternateGrpInTheList = params.showGroupOp === 'T';
        params.showRouteOperations = (queryType != 'SFE_TI' ? this.domain.current.showRouteOperations : false);
        if (params.showGroupOp === 'T' || params.showRouteOperations) {
            this.domain.selectedGroupOperationListRows = [];
            this.domain.showGroupOperationList = true;
        } else {
            this.domain.showGroupOperationList = false;
        }
        this.queryPromise = this.dataService[this.domain.current.query](params);
        this.queryResultPromise = this.queryPromise.then(data => {
            $log.info('Received: ', data);
            if (data.data.message && !self.isMessageTypeInfo(data.data.message, data.data.messageType, self.domain.messageDialogBoxService)) {
                self.warningMessage = data.data.message;
                angular.element('#warningMess').modal('show');
            } else {
                self.domain.current.woBatches = data.data.workOrderBatchs;
                self.domain.current.sfeMaterialAllocationList = data.data.sfeMaterialAllocationList || [];
                self.populateWoToBatchData();
                self.domain.current.gridData = data.data.list;
                self.domain.current.mapSource = new DevExpress.data.DataSource({
                    "store":    self.domain.current.gridData,
                    "paginate": false
                });
                self.domain.current.recordIndex = 0;
                $log.info("recordIndex: ", self.domain.current.recordIndex);

                let gridContainer = (queryType === 'SFE_TI' ? self.domain.infoTI.gridController : queryType === 'SFE_WO_ROUTE' ? self.domain.infoWORoute.gridController : self.domain.infoWO.gridController);
                var dataGrid = getGridInstance(gridContainer);
                self.addCustomSegmentInGrid(queryType, data.data.customDataFields, dataGrid, self);
                dataGrid.refresh();
            }
        });
    }

    startStampClick(row) {
        let self = this;
        let selectedRow = this.domain.current.gridData[row];
        self.performValidationForSelectedRow(selectedRow, self, true).then(cont => {
            if (cont) {
                let customElementDataDTO = [];
                let startTime = null;
                //Get current db time
                self.dataService.getCurrentDBTime().then(result => {
                    //Create dto to save
                    startTime = self.frmtDateToDate(result.data.currentDate, true);
                    let data = {};
                    data.elementId = selectedRow.customDataSegments.startTime.timeControlElementId;
                    data.elapsedTime = "";
                    if (startTime instanceof Date) {
                        data.startTime = self.frmtDateDetailedToDate(startTime, true);
                    }
                    customElementDataDTO.push(data);
                    self.saveCustomElementData(customElementDataDTO, selectedRow).then(resp => {
                        if (resp.success) {
                            //Update the 'Start Time' in sfeList grid row
                            selectedRow.customDataSegments.startTime.elementValue = data.startTime;
                            selectedRow.customDataSegments.elapsedTime.elementValue = 0;
                            //Start incrementing elapsed time every minute
                            selectedRow.customDataSegments.elapsedTime.timer = self.$interval(function () {
                                selectedRow.customDataSegments.elapsedTime.elementValue++;
                            }, 60000);
                            self.domain.current.intervals.push(selectedRow.customDataSegments.elapsedTime.timer);
                            self.startOperationIfNotStarted(selectedRow).then(response => {
                                selectedRow.operationStatus = 'S';
                            });
                        }
                    });
                });
            }
        });
    }

    stopStampClick(row) {
        let self = this;
        let selectedRow = this.domain.current.gridData[row];
        let customElementDataDTO = [];
        let endTime = null;
        self.performValidationForSelectedRow(selectedRow, self, true).then(cont => {
            if (cont) {
                //Get current db time
                this.dataService.getCurrentDBTime().then(result => {
                    //Create dto to save
                    endTime = this.frmtDateToDate(result.data.currentDate, true);
                    let data = {};
                    data.elementId = selectedRow.customDataSegments.endTime.timeControlElementId;
                    data.startTime = selectedRow.customDataSegments.startTime.elementValue;
                    if (endTime instanceof Date) {
                        data.endTime = this.frmtDateDetailedToDate(endTime, true);
                    }
                    //calculate elapsed time
                    let diff = Math.abs(this.frmtDateToDate(data.startTime, true) - this.frmtDateToDate(data.endTime, true));
                    data.elapsedTime = Math.floor((diff / 1000) / 60); // In minutes

                    customElementDataDTO.push(data);
                    self.saveCustomElementData(customElementDataDTO, selectedRow).then(resp => {
                        //Update the 'Start Time' in sfeList grid row
                        if (resp.success) {
                            selectedRow.customDataSegments.endTime.elementValue = data.endTime;
                            selectedRow.customDataSegments.elapsedTime.elementValue = data.elapsedTime;
                            //Cancel the interval since we don't need it after clicking on 'Stop'
                            if (selectedRow.customDataSegments.elapsedTime.timer) {
                                this.$interval.cancel(selectedRow.customDataSegments.elapsedTime.timer);
                            }
                        }
                    });
                });
            }
        });
    }

    getSfeMaterialAllocationListByWorkOrder(dataWorkOrder) {
        let matchedItems = [];
        matchedItems = this.domain.current.sfeMaterialAllocationList.filter(item => item.workOrder == dataWorkOrder);
        return matchedItems;
    }

    numberProcess(lval, compare, rarr) {
        let res = false;
        for (let i = 0; i < rarr.length; i++) {
            let val = rarr[i];
            switch (compare) {
                case "EQUALS":
                    if (lval == val) {
                        res = true;
                    }
                    break;
                case "NOTEQ":
                    if (lval != val) {
                        res = true;
                    }
                    break;
                case "GTEQ":
                    if (lval >= val) {
                        res = true;
                    }
                    break;
                case "LTEQ":
                    if (lval <= val) {
                        res = true;
                    }
                    break;
                default:
                    break;
            }
        }
        return res;
    }

    dayRemainProcess(expDate, val) {
        let currentDbDate = moment(this.currentDate).startOf('day');
        let expirationDate = moment(this.frmtDateToDate(expDate)).startOf('day');
        let dayRemain = expirationDate.diff(currentDbDate, 'days');

        if (val == 0) {
            return dayRemain < val;
        } else {
            return dayRemain <= val;
        }
    }

    processFormatCriteria(crit, data) {
        $log.info("processFormatCriteria: ", crit, data);
        let arr = crit.criteriaValue;
        switch (crit.columnValue) {
            case "segmentType":
                if (data.customDataSegments) {
                    let obj = arr.find(function (o) {
                        for (let t in data.customDataSegments) {
                            let s = data.customDataSegments[t];
                            return o == s.elementType;
                        }
                    });
                    switch (crit.operationValue) {
                        case "INLIST1":
                            if (obj) {
                                return true;
                            } else {
                                return false;
                            }
                        case "NOTINLIST1":
                            if (obj) {
                                return false;
                            } else {
                                return true;
                            }
                        default:
                            break;
                    }
                }
                return false;
            case "segmentName":
                if (data.customDataSegments) {
                    let obj = arr.find(function (o) {
                        for (let t in data.customDataSegments) {
                            let s = data.customDataSegments[t];
                            return o == s.displayName;
                        }
                    });
                    switch (crit.operationValue) {
                        case "INLIST2":
                            if (obj) {
                                return true;
                            } else {
                                return false;
                            }
                        case "NOTINLIST2":
                            if (obj) {
                                return false;
                            } else {
                                return true;
                            }
                        default:
                            break;
                    }
                }
                return false;
            case "timeElapsed":
                if (data.customDataSegments && data.customDataSegments.elapsedTime) {
                    return this.numberProcess(data.customDataSegments.elapsedTime.elementValue, crit.operationValue, arr);
                } else {
                    return false;
                }
            case "timeRemain":
                if (data.customDataSegments) {
                    return this.numberProcess(data.customDataSegments.remainingTime, crit.operationValue, arr);
                } else {
                    return false;
                }
            case "workCenter":
                if (data.workCenter) {
                    let obj = arr.find(function (o) {
                        return o == data.workCenter;
                    });
                    switch (crit.operationValue) {
                        case "INLIST3":
                            if (obj) {
                                return true;
                            } else {
                                return false;
                            }
                        case "NOTINLIST3":
                            if (obj) {
                                return false;
                            } else {
                                return true;
                            }
                        default:
                            break;
                    }
                }
                return false;
            case "operationCode":
                if (data.operationCode) {
                    let obj = arr.find(function (o) {
                        return o == data.operationCode;
                    });
                    switch (crit.operationValue) {
                        case "INLIST4":
                            if (obj) {
                                return true;
                            } else {
                                return false;
                            }
                        case "NOTINLIST4":
                            if (obj) {
                                return false;
                            } else {
                                return true;
                            }
                        default:
                            break;
                    }
                }
                return false;
            case "stepOrder":
                return this.numberProcess(data.stepOrder, crit.operationValue, arr);
            case "operationStatus":
                if (data.operationStatus) {
                    let obj = arr.find(function (o) {
                        return o == data.operationStatus;
                    });
                    switch (crit.operationValue) {
                        case "INLIST5":
                            if (obj) {
                                return true;
                            } else {
                                return false;
                            }
                        case "NOTINLIST5":
                            if (obj) {
                                return false;
                            } else {
                                return true;
                            }
                        default:
                            break;
                    }
                }
                return false;
            case "partNumber":
                if (data.partNumber) {
                    for (let i = 0; i < arr.length; i++) {
                        let val = arr[i];
                        switch (crit.operationValue) {
                            case "START":
                                if (data.partNumber.startsWith(val)) {
                                    return true;
                                }
                                break;
                            case "END":
                                if (data.partNumber.endsWith(val)) {
                                    return true;
                                }
                                break;
                            case "CONTAIN":
                                if (data.partNumber.indexOf(val) > -1) {
                                    return true;
                                }
                                break;
                            case "NOTCONTAIN":
                                if (data.partNumber.indexOf(val) == -1) {
                                    return true;
                                }
                                break;
                            default:
                                break;
                        }
                    }
                }
                return false;
            case "timeLapseWarning":
                if (data.customDataSegments && data.customDataSegments.timeLapseWarning) {
                    for (let i = 0; i < arr.length; i++) {
                        let val = arr[i];
                        if (crit.operationValue == "DAYREMAIN" && data.customDataSegments.timeLapseWarning.elementValue) {
                            return this.dayRemainProcess(data.customDataSegments.timeLapseWarning.elementValue, val);
                        }
                    }
                }
                return false;
            case "timeLapseExpirationDate":
                if (data.customDataSegments && data.customDataSegments.timeLapseExpirationDate) {
                    for (let i = 0; i < arr.length; i++) {
                        let val = arr[i];
                        if (crit.operationValue == "DAYREMAIN" && data.customDataSegments.timeLapseExpirationDate.elementValue) {
                            return this.dayRemainProcess(data.customDataSegments.timeLapseExpirationDate.elementValue, val);
                        }
                    }
                }
                return false;
            case "shelfLifeExpirationDate":
                if (this.domain.current.sfeMaterialAllocationList && this.domain.current.sfeMaterialAllocationList.length > 0) {
                    for (let i = 0; i < arr.length; i++) {
                        let val = arr[i];
                        if (crit.operationValue == "DAYREMAIN") {
                            if (data.matchedSfeMaterialAllocationList == null) {
                                data.matchedSfeMaterialAllocationList = this.getSfeMaterialAllocationListByWorkOrder(data.workOrder);
                            }
                            let matchedItems = data.matchedSfeMaterialAllocationList.filter(item => {
                                return this.dayRemainProcess(item.shelfLifeExpirationDate, val);
                            });
                            data.matchedSfeMaterialAllocationList = matchedItems;
                            return data.matchedSfeMaterialAllocationList.length > 0;
                        }
                    }
                }
                return false;
            case "roomTemperatureExpirationDate":
                if (this.domain.current.sfeMaterialAllocationList && this.domain.current.sfeMaterialAllocationList.length > 0) {
                    for (let i = 0; i < arr.length; i++) {
                        let val = arr[i];
                        if (crit.operationValue == "DAYREMAIN") {
                            if (data.matchedSfeMaterialAllocationList == null) {
                                data.matchedSfeMaterialAllocationList = this.getSfeMaterialAllocationListByWorkOrder(data.workOrder);
                            }
                            let matchedItems = data.matchedSfeMaterialAllocationList.filter(item => {
                                return this.dayRemainProcess(item.roomTemperatureExpirationDate, val);
                            });
                            data.matchedSfeMaterialAllocationList = matchedItems;
                            return data.matchedSfeMaterialAllocationList.length > 0;
                        }
                    }
                }
                return false;
            case "coolerExpirationDate":
                if (this.domain.current.sfeMaterialAllocationList && this.domain.current.sfeMaterialAllocationList.length > 0) {
                    for (let i = 0; i < arr.length; i++) {
                        let val = arr[i];
                        if (crit.operationValue == "DAYREMAIN") {
                            if (data.matchedSfeMaterialAllocationList == null) {
                                data.matchedSfeMaterialAllocationList = this.getSfeMaterialAllocationListByWorkOrder(data.workOrder);
                            }
                            let matchedItems = data.matchedSfeMaterialAllocationList.filter(item => {
                                return this.dayRemainProcess(item.coolerExpirationDate, val);
                            });
                            data.matchedSfeMaterialAllocationList = matchedItems;
                            return data.matchedSfeMaterialAllocationList.length > 0;
                        }
                    }
                }
                return false;
            case "remainingCoolerMinutes":
                if (this.domain.current.sfeMaterialAllocationList && this.domain.current.sfeMaterialAllocationList.length > 0) {
                    if (data.matchedSfeMaterialAllocationList == null) {
                        data.matchedSfeMaterialAllocationList = this.getSfeMaterialAllocationListByWorkOrder(data.workOrder);
                    }
                    let matchedItems = data.matchedSfeMaterialAllocationList.filter(item => {
                        return this.numberProcess(item.remainingCoolerMinutes, crit.operationValue, arr);
                    });
                    data.matchedSfeMaterialAllocationList = matchedItems;
                    return data.matchedSfeMaterialAllocationList.length > 0;
                }
                return false;
            case "matHandlingExpLifeDate":
                if (this.domain.current.sfeMaterialAllocationList && this.domain.current.sfeMaterialAllocationList.length > 0) {
                    for (let i = 0; i < arr.length; i++) {
                        let val = arr[i];
                        if (crit.operationValue == "DAYREMAIN") {
                            if (data.matchedSfeMaterialAllocationList == null) {
                                data.matchedSfeMaterialAllocationList = this.getSfeMaterialAllocationListByWorkOrder(data.workOrder);
                            }
                            let matchedItems = data.matchedSfeMaterialAllocationList.filter(item => {
                                return this.dayRemainProcess(item.matHandlingExpLifeDate, val);
                            });
                            data.matchedSfeMaterialAllocationList = matchedItems;
                            return data.matchedSfeMaterialAllocationList.length > 0;
                        }
                    }
                }
                return false;
            case "shelfLifeWipExpirationDate":
                if (this.domain.current.sfeMaterialAllocationList && this.domain.current.sfeMaterialAllocationList.length > 0) {
                    for (let i = 0; i < arr.length; i++) {
                        let val = arr[i];
                        if (crit.operationValue == "DAYREMAIN") {
                            if (data.matchedSfeMaterialAllocationList == null) {
                                data.matchedSfeMaterialAllocationList = this.getSfeMaterialAllocationListByWorkOrder(data.workOrder);
                            }
                            let matchedItems = data.matchedSfeMaterialAllocationList.filter(item => {
                                return this.dayRemainProcess(item.shelfLifeWipExpirationDate, val);
                            });
                            data.matchedSfeMaterialAllocationList = matchedItems;
                            return data.matchedSfeMaterialAllocationList.length > 0;
                        }
                    }
                }
                return false;
            default:
                return false;
        }
    }

    processFormatGroup(group, data) {
        $log.info("processFormatGroup", group);
        let relation = group.relation;
        let conditions = group.conditions;
        if (relation == 'AND') {
            for (let i = 0; i < conditions.length; i++) {
                let obj = conditions[i];
                let res;
                if (obj.conditions) {
                    res = this.processFormatGroup(obj, data);
                } else {
                    res = this.processFormatCriteria(obj, data);
                }
                if (!res) {
                    return false;
                }
            }
            return true;
        } else {
            for (let i = 0; i < conditions.length; i++) {
                let obj = conditions[i];
                let res;
                if (obj.conditions) {
                    res = this.processFormatGroup(obj, data);
                } else {
                    res = this.processFormatCriteria(obj, data);
                }
                if (res) {
                    return true;
                }
            }
            return false;
        }
    }

    formatRows(e) {
        $log.info("formatRows", e);
        if (this.domain.getQueryType() != 'SFE_TI' && e.rowType == 'data') {
            for (let i = 0; i < this.formattingConditions.length; i++) {
                let cf = this.formattingConditions[i];
                if ( cf.enabled == 'T') {
                    e.data.matchedSfeMaterialAllocationList = null;
                    let appliesToRow = this.processFormatGroup(cf.details, e.data);
                    //If condition conflicts with each other than later condition will override previous condition
                    if (appliesToRow && cf.fillColor) {
                        e.rowElement.css('background', cf.fillColor);
                        e.rowElement.removeClass("dx-row-alt");
                    }
                    if (appliesToRow && cf.textColor) {
                        e.rowElement.css('color', cf.textColor);
                    }
                }
            }
        }
    }

    // getFormattingConditionFromDb() {
    //     this.formattingConditions = [];
    //     let params = this.createGUserSettingsDTO( "4", "GLOBAL_SETTING", "SFE_LIST_SETTINGS" );
    //     return this.dataService.getGUserSettings( params ).then( result => {
    //         if ( result.data.message ) {
    //             this.warningMessage = result.data.message;
    //             angular.element( '#warningMess' ).modal( 'show' );
    //         } else if ( result.data.ldata ) {
    //             let userSettingsdata = JSON.parse( result.data.ldata );
    //             this.formattingConditions = userSettingsdata.formattingConditions;
    //         } else {
    //             this.formattingConditions = [];
    //         }
    //     } );
    // }

    openConditionalFormattingModal() {
        openConditionFormat();
    }

    // addEmptyCondition() {
    //     this.formattingConditions.push({
    //         color: "",
    //         operator: "lessThan",
    //         value: ""
    //     })
    // }

    // deleteCondition(index) {
    //     if( index !== -1 ) {
    //         this.formattingConditions.splice(index, 1);
    //     }
    // }

    // saveConditionalFormatting() {
    //     angular.element( '#conditionalFormatting' ).modal( 'hide' );
    //     let userSettings = {
    //         "formattingConditions":   this.formattingConditions
    //     };
    //     let userSettingsString = angular.toJson( userSettings ); //Angular toJson strips out any $$ properties.
    //     let params = this.createGUserSettingsDTO( "4", "GLOBAL_SETTING", "SFE_LIST_SETTINGS" );
    //     params.lData = userSettingsString;
    //     $log.info( "User Settings save obj:", params );
    //     this.dataService.saveGUserSettings( params ).then( result =>{
    //         if ( result.message ) {
    //             this.warningMessage = result.message;
    //             angular.element( '#warningMess' ).modal( 'show' );
    //         }
    //     } );
    // }

    saveCustomElementData(customElementDataDTO, row) {
        //Save the data
        let params = {
            "customElementsData": customElementDataDTO,
            "moduleSn":           row.minStepSn,
            "loginId":            this.userData.loginId,
            "workOrder":          row.workOrder,
            "workCenter":         row.workCenter,
            "operationCode":      row.operationCode,
            "stepOrder":          row.stepOrder,
            "operationStatus":    row.operationStatus,
            "partNumber":         row.partNumber,
            "moduleType":         "SN",
            "businessUnit":       row.businessUnit,
            "moduleFk":           row.goperationPk,
            "moduleRev":          row.opcodeRevision
        };
        return this.sfeListService.saveCustomElementDataForSn(params).then(resp => {
            let message = resp.message;
            if (message) {
                this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                angular.element('#warningMess').modal('show');
            } else {
                return resp;
            }
        });
    }

    addCustomSegmentInGrid(queryType, customDataFields, dataGrid, self) {
        //Add custom elements as a column
        if (!this.domain.current.intervals) {
            this.domain.current.intervals = [];
        }
        angular.forEach(this.domain.current.intervals, function (interval) {
            self.$interval.cancel(interval);
        });
        this.domain.current.intervals.length = 0;
        if (queryType === 'SFE_WO' || queryType === 'SFE_WO_ROUTE') {
            //Reset the columns because user may has changed value of "Show Route Operations" check box
            if (dataGrid) {
                dataGrid._options.columns =  queryType === 'SFE_WO' ? self.sfeListService.getListGridColumnsWO(self.vari[0]) : self.sfeListService.getListGridColumnsWORoute(self.vari[0]);
            }
            //Start incrementing elapsed time every minute
            for (let i = 0; i < self.domain.current.gridData.length; i++) {
                if (self.domain.current.gridData[i].customDataSegments && self.domain.current.gridData[i].customDataSegments.elapsedTime && self.domain.current.gridData[i].customDataSegments.elapsedTime.elementValue && self.domain.current.gridData[i].customDataSegments.startTime.elementValue && !self.domain.current.gridData[i].customDataSegments.endTime.elementValue) {
                    self.domain.current.gridData[i].customDataSegments.elapsedTime.timer = this.$interval(function () {
                        self.domain.current.gridData[i].customDataSegments.elapsedTime.elementValue++;
                    }, 60000);
                    self.domain.current.intervals.push(self.domain.current.gridData[i].customDataSegments.elapsedTime.timer);
                }
            }

            if (customDataFields) {
                var columns = queryType === 'SFE_WO' ? self.sfeListService.getListGridColumnsWO(self.vari[0]) : self.sfeListService.getListGridColumnsWORoute(self.vari[0]);
                //Add routing info columns
                // let routeOperationColumns = self.sfeListService.getRoutingOperationFields(self.vari[0]);
                // if (self.domain.allowAlternateGrpInTheList && routeOperationColumns.length > 0) {
                //     routeOperationColumns.push({
                //         "alignment": 'center',
                //         "dataField": 'alternateGrp',
                //         "caption":   this.vari[0].ALTERNATE_GROUP
                //     });
                // }
                // for (let i = 0; i < routeOperationColumns.length; i++) {
                //     columns.push(routeOperationColumns[i]);
                // }
                var state = dataGrid.state();
                //Add columns for custom elements
                for (var key in customDataFields) {
                    let newColumn = {
                        "alignment": 'center',
                        "dataField": 'customDataSegments.' + customDataFields[key].elementId + '.elementValue',
                        "caption":   customDataFields[key].displayName
                    };
                    //Add derived column
                    if (key == 'remainingTime') {
                        newColumn.cellTemplate = function (container, options) {
                            if ((options.data.customDataSegments && options.data.customDataSegments.duration && options.data.customDataSegments.duration.elementValue) && (options.data.customDataSegments.endTime && !options.data.customDataSegments.endTime.elementValue) && (options.data.customDataSegments.elapsedTime && options.data.customDataSegments.elapsedTime.elementValue != null)) {
                                let remainingTime = options.data.customDataSegments.duration.elementValue - options.data.customDataSegments.elapsedTime.elementValue;
                                options.data.customDataSegments.remainingTime = remainingTime < 0 ? 0 : remainingTime;
                                container[0].innerText = remainingTime < 0 ? 0 : remainingTime;
                            }
                        };
                    }
                    columns.push(newColumn);
                }

                let timeDurationControl = {
                    "alignment":    'center',
                    "dataField":    'timeDurationControl',
                    "cellTemplate": (container, options) => {
                        if (options.data.operationStatus !== "C" && options.data.customDataSegments && options.data.customDataSegments.startTime && !options.data.customDataSegments.startTime.elementValue) {
                            $('<button type="button" class="btn btn-sm btn-default">Start</button>').on('dxclick', function (evt) {
                                evt.stopPropagation();
                                self.startStampClick(options.rowIndex);
                            }).appendTo(container);
                        } else if (options.data.operationStatus !== "C" && options.data.customDataSegments && options.data.customDataSegments.startTime && options.data.customDataSegments.startTime.elementValue && options.data.customDataSegments.endTime && !options.data.customDataSegments.endTime.elementValue) {
                            $('<button type="button" class="btn btn-sm btn-default">Stop</button>').on('dxclick', function (evt) {
                                evt.stopPropagation();
                                self.stopStampClick(options.rowIndex);
                            }).appendTo(container);
                        }
                    }
                };
                columns.push(timeDurationControl);
                //Update the column in grid
                dataGrid.option("columns", columns);
                //If we don't restore the state of grid then grid will loose the column order and add custom fields randomly between other columns
                dataGrid.state(state);
                self.domain.current.gridColumns = columns;
            }
        }
    }

    getWorkOrderStep() {
        let gWorkOrderStep = {
            "workOrder":       this.domain.selectedWorkOrderData.workOrder,
            "operationStatus": this.domain.currentOperationInfo.woOperationStepRecord.operationStatus,
            "whoModifiedStep": this.userData.loginId,
            "stepOrder":       this.domain.currentOperationInfo.woOperationStepRecord.stepOrder ? this.domain.currentOperationInfo.woOperationStepRecord.stepOrder : 0,
            "stepOrderSub":    this.domain.currentOperationInfo.woOperationStepRecord.stepOrderSub ? this.domain.currentOperationInfo.woOperationStepRecord.stepOrderSub : 0,
            "businessUnit":    this.userData.businessUnit,
            "routeRev":        this.domain.currentOperationInfo.woOperationStepRecord.routeRev ? this.domain.currentOperationInfo.woOperationStepRecord.routeRev : 0,
            "mfgQty":          null,
            "partNumber":      this.domain.selectedWorkOrderData.partNumber
        };
        return gWorkOrderStep;
    }

    startOperationIfNotStarted(selectedRow) {
        let self = this;
        let gWorkOrderStep = {
            "workOrder":       selectedRow.workOrder,
            "operationStatus": selectedRow.operationStatus,
            "whoModifiedStep": this.userData.loginId,
            "stepOrder":       selectedRow.stepOrder ? selectedRow.stepOrder : 0,
            "stepOrderSub":    selectedRow.stepOrderSub ? selectedRow.stepOrderSub : 0,
            "businessUnit":    this.userData.businessUnit,
            "routeRev":        selectedRow.routeRev ? selectedRow.routeRev : 0,
            "mfgQty":          null,
            "partNumber":      selectedRow.partNumber
        };
        if (selectedRow.operationStatus === 'W') {
            return this.sfeListService.startWorkOrderOperation(gWorkOrderStep).then(data => {
                self.loadWoOperationsList(self.domain.selectedWorkOrderData, self);
            });
        }
    }

    refreshData() {
        if (this.domain.current.lastQuery) {
            this.executeQuery(this.domain.current.lastQuery);
        }
    }

    refreshGrid() {
        let dataGrid;
        dataGrid = getGridInstance(this.domain.current.gridController);
        dataGrid.refresh();
        dataGrid.repaint();
    }

    navigateToInstructionTab(rowData) {
        let params = {
            "rowData":   rowData,
            "fromState": this.fromState
        };
        var hasOriginalOperationSteps = (this.domain.originalOperationGridData.length > 0);
        if (hasOriginalOperationSteps) {
            $log.info('navigateToInstructions', params);
            this.navigateToInstruction(params);
        } else {
            if (!this.domain.operationListModifiedNotApproved || this.domain.operationListModifiedNotApproved.length == 0) {
                $log.info('noRoutingExistsMesssage', params);
                super.noRoutingModal(this.parentScope);
            }
        }
    }

    navigateToInstruction(params) {
        this.$state.go('app.shopfloorexecution.sfeinstructions', params);
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.domain.current.gridController);
        if (dataGrid) {
            dataGrid.selectRows(this.domain.selectedWorkOrderData, false);
        }

        if (this.getQuickQueryEntry() && this.domain.current.gridData.length == 1) {
            this.setQuickQueryEntry(false);
            this.navigateToInstructionTab(this.sfeRowData);
        }
        this.setQuickQueryEntry(false);
    }

    populateWoToBatchData() {
        this.domain.workOrderHasBatch = {};
        this.domain.completeGroupListingData = [];
        if (this.domain.current.woBatches) {
            this.concatWoToBatchData(this.domain.current.woBatches);
        }
    }

    // canSelectOperationRow(toBeSelected) {
    //     let canSelect = false;
    //     if (!this.domain.selectedGroupOperationListRows || this.domain.selectedGroupOperationListRows.length == 0) {
    //         canSelect = true;
    //     } else {
    //         //&& toBeSelected.allowBatchOpCompletion == "T"
    //         if (toBeSelected.operationStatus != 'C') {
    //             let workOrders = this.domain.selectedGroupOperationListRows.map(record => record.workOrder);
    //             let firstCondition = toBeSelected.availableQuantity > 0;
    //             let secondCondition = this.domain.selectedGroupOperationListRows[0].operationCode == toBeSelected.operationCode;
    //             let thirdCondition = !workOrders.includes(toBeSelected.workOrder);
    //             canSelect = firstCondition && secondCondition
    //                 && thirdCondition && this.domain.selectedGroupOperationListRows[0].availableQuantity > 0;
    //         }
    //     }
    //     return canSelect;
    // }

    // canSelectMultipleRowsAtaTime(selectedRows) {
    //     let canSelect = true;
    //     let referenceOpCode = selectedRows[0].operationCode;
    //     let workOrders = [];
    //     selectedRows.forEach(row => {
    //         if (row.operationStatus == 'C' || workOrders.includes(row.workOrder) || row.availableQuantity <= 0
    //             || row.operationCode != referenceOpCode) {
    //             canSelect = false;
    //         } else {
    //             workOrders.push(row.workOrder);
    //         }
    //     });
    //     return canSelect;
    // }
}

export default SfeListController;
