// LINT_TAG 6223471A3B6502E80A04EF91F61DE4C57E2306EB7FF1A274C40C00127EC6CE82
'use strict';
import $log from 'hlog';
import ComplaintHandlingController from '../complainthandling.controller';
import GridController from '../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig, gridGetSelectedRowsDataAll } from '../../grid/grid.controller';

class ChListController extends ComplaintHandlingController {
    constructor(chListService, dataService, $state, complainthandlingdomain, $stateParams, $q, $scope, $compile, $location, $timeout, shopfloorexecutiondomain, $window, messageDialogBoxService, notificationService) {
        super('chList', dataService, complainthandlingdomain, chListService, $state, $stateParams, $q, $scope, $compile, $timeout, messageDialogBoxService, notificationService);

        this.location = $location;
        this.fromState = $stateParams.fromState;
        if ($stateParams.data) {
            this.passedQuery = $stateParams.data.params;
            $log.info("passedQuery: ", this.passedQuery);
        }
        this.chListService = chListService;
        this.chListGridContainer = 'chListGridContainer';
        this.chListGenericName = this.enums.COMPLAINT_HANDLING_LIST_GENERIC_NAME;
        this.internalUserOrAdmin = (this.userData.restrictSupplier == null ? true : false);
        this.parentScope = $scope.$parent.$parent.vm;
        this.pivotGridConfig = null;
        this.chPwAdmin = this.domain.pwAdmin;
        this.domain.setProcessEnabled(false);
        this.selectedCheckedStatus = null;
        this.repaintGrid = false;
        this.clickTimer = null;
        this.lastRowCLickedId = null;
        this.$scope = $scope;
        this.$compile = $compile;
        this.win = $window;

        this.domain.sName = this.lastDotName(this.$state.current.name);

        // Need to handle loading of grid differently when we're in sfeComplaintHandling vs complainthandling.
        //   In sfeComplaintHandling we want to load all CH's with the WO # on the current SFE WorkOrder.
        // Also want to force a reload of CH list when we switch back to CH from SFE
        let prevState = this.$state.previousState.name;
        // if (this.domain.listGridLoadModule != this.getCurrentModule(this.$state.current.name) || !prevState.includes("complainthandling")) {
        //     this.domain.setChList([]);
        //     this.domain.query = '';
        //     this.domain.sfeWorkOrder = {};
        //     this.domain.sfeOperation = {};
        // }

        // as we add in more external links, we'll want to conditional assign of externalDomain
        if (this.domain.isShopFloorCh) {
            this.domain.externalDomain = shopfloorexecutiondomain;
            if (this.domain.externalDomain) {
                this.domain.externalDomain.tab = 'CH';
            }
        } else {
            this.domain.externalDomain = null;
        }

        if (this.domain.isShopFloorCh && this.domain.externalDomain) {
            this.loadSfeQuery(this.domain.externalDomain.selectedWorkOrderData);
            // this.loadChListGrid( this.domain.query );
        }

        this.firstLoad = true;
        this.listViewType = 'summary';

        this.qyeryButton = false;
        let self = this;
        if (this.vari) {
            this.chListGridConfig = this.listGetGridConfig(this);
        } else {
            $scope.$on('LANGUAGE_READY', function () {
                self.vari = self.dataService.returnLanguage();
                self.chListGridConfig = self.listGetGridConfig(self);
            });
        }
        $scope.$on('tip:logout', () => {
            $log.info("chlist tip:logout");
            this.removeOrAddListeners(false);
            var doLogout = this.cleanup("tip:logout");
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });

        this.addCol = {};
        this.addCol.radio = {
            "model":  "SUM",
            "radio1": { "val": "SUM", "display": "SUMMARY", "check": true },
            "radio2": { "val": "DET", "display": "DETAIL", "check": false }
        };
        this.autoload = (this.domain.getChList().length > 0 || this.passedQuery) ? false : true;
        this.queryArg = {
            "queryType":    'CH',
            "accessName":   '',
            "useDefault":   true,
            "loadFunction": this.loadChListGrid,
            "autoLoad":     this.autoload,
            "ctx":          this,
            "addCol":       this.addCol
        };

        this.chListGridData = [];

        if (this.passedQuery) {
            this.mapSource = null;
            this.loadChListGrid(this.passedQuery);
            this.passedQuery = null;
        } else if (this.domain.getChList().length > 0) {
            this.chListGridData = this.domain.getChList();
            this.mapSource = new DevExpress.data.DataSource({
                "store":    this.chListGridData,
                "paginate": false
            });
            setTimeout(() => {
                //add data segments in the grid columns
                var columns = self.buildAdditionalGridColumns(self);
                self.pivotGridConfig = updatePivotGridConfig(self.chListGridData, 'chListPivot', self, self.gridConfigList, 'chListPivotGeneric', columns);
                self.pivotGridConfig.stateStoring = initGridStateStoring(self, 'chListPivot', 'chListPivotGeneric');
                self.pivotGridConfig.pivotgridcontainer = "chListPivot";
                self.pivotGridConfig.stategenericname = 'chListPivotGeneric';
            }, 0);
        } else {
            if (this.domain.query) {
                this.queryArg.autoLoad = false;
                let params = this.domain.query;
                this.loadChListGrid(params);
            }
        }

        this.chListgridCanEdit = this.gridCanEdit;
        this.gridcanexport = false;
        this.userData = dataService.getUser().getUserData();
        this.domain.setIsStateFromChUIConfig(false);

        //this.loadChListGrid();

        $('#chDisposition').show();

        $scope.$on('SEND_QB_PREP', function () {
            $log.info("Broadcast for prep_querybuilder");
            $scope.$broadcast("PREP_QUERYBUILDER", self.queryArg);
        });

        $scope.$on('CH_RECORD_CHANGED', function () {
            self.changeSelectedRow();
        });

        $scope.$on('SFE_RECORD_CHANGED', function () {
            self.loadSfeQuery(self.domain.externalDomain.selectedWorkOrderData);
            self.domain.setSelectedListRow(null);
            if (self.domain.query) {
                self.loadChListGrid(self.domain.query);
            }
        });
        this.loadChListGrid( this.domain.query );
    }

    setGridOptions() {
        let datagrid = getGridInstance(this.chListGridContainer);
        datagrid.option("export.enabled", true);
        datagrid.option("selection.mode", "multiple");

        datagrid.repaint();
    }

    drilldownAssignedTo(index) {
        let datagrid = getGridInstance(this.chListGridContainer);
        let key = datagrid.getKeyByRowIndex(index);
        if (key) {
            datagrid.byKey(key).then(data => {
                this.domain.findFormLoaded.tipinfodrilldownform = true;
                this.timeout(() => {
                    this.viewInfoDrilldown(data.chWhoResp, this.vari[0].ASSIGNED_TO, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
                }, 0);
            });
        }
    }

    drilldownAuthor(index) {
        let datagrid = getGridInstance(this.chListGridContainer);
        let key = datagrid.getKeyByRowIndex(index);
        if (key) {
            datagrid.byKey(key).then(data => {
                this.domain.findFormLoaded.tipinfodrilldownform = true;
                this.timeout(() => {
                    this.viewInfoDrilldown(data.chInspector, this.vari[0].AUTHOR, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
                }, 0);
            });
        }
    }

    drilldownCheckedOutBy(index) {
        let datagrid = getGridInstance(this.chListGridContainer);
        let key = datagrid.getKeyByRowIndex(index);
        if (key) {
            datagrid.byKey(key).then(data => {
                this.domain.findFormLoaded.tipinfodrilldownform = true;
                this.timeout(() => {
                    this.viewInfoDrilldown(data.checkedOutBy, this.vari[0].CHECKED_OUT_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
                }, 0);
            });
        }
    }

    drilldownCheckedInBy(index) {
        let datagrid = getGridInstance(this.chListGridContainer);
        let key = datagrid.getKeyByRowIndex(index);
        if (key) {
            datagrid.byKey(key).then(data => {
                this.domain.findFormLoaded.tipinfodrilldownform = true;
                this.timeout(() => {
                    this.viewInfoDrilldown(data.checkedInBy, this.vari[0].CHECKED_IN_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
                }, 0);
            });
        }
    }

    drilldownReleasedBy(index) {
        let datagrid = getGridInstance(this.chListGridContainer);
        let key = datagrid.getKeyByRowIndex(index);
        if (key) {
            datagrid.byKey(key).then(data => {
                this.domain.findFormLoaded.tipinfodrilldownform = true;
                this.timeout(() => {
                    this.viewInfoDrilldown(data.releasedBy, this.vari[0].RELEASED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
                }, 0);
            });
        }
    }

    getCurrentModule(current) {
        // looking for root routing (complainthandling vs shopfloorexecution )
        //  ie. app.complainthandling.chlist to app.shopfloorexecution.sfecomplainthandling.sfechlist
        let s1 = current.split('.');
        return s1[1];
    }

    buildAdditionalGridColumns(self) {
        let dataGrid = getGridInstance(self.chListGridContainer);

        let addon;
        if (self.chListGridData && self.chListGridData[0] && self.chListGridData[0].additionalFields) {
            addon = self.chListGridData[0].additionalFields;
        }
        if (!addon) {
            addon = [];
        }

        let columns = self.chListService.getListGridColumns(this.vari[0], this.$scope, this.$compile);
        let state = dataGrid.state();

        dataGrid.beginUpdate();

        for (let i = 0; i < addon.length; i++) {
            let name = "AD-" + addon[i].displayName;
            let field = "additionalFields[" + i + "].customValue";
            let display = self.getVariMessage(addon[i].displayName);
            let type = "string";
            if (addon[i].name.includes("DATE")) {
                type = "datetime";
            } else if (addon[i].name.includes("NUMBER")) {
                type = "number";
            }
            let column = {
                "name":      name,
                "alignment": 'center',
                "dataField": field,
                "dataType":  type,
                "caption":   display
            };
            columns.push(column);
        }

        dataGrid.option("columns", columns);

        dataGrid.state(state);

        for (let i = 0; i < addon.length; i++) {
            let name = "AD-" + addon[i].displayName;
            let field = "additionalFields[" + i + "].customValue";

            let colopt = dataGrid.columnOption(name);
            if (colopt) {
                let index = colopt.index;
                dataGrid.columnOption(index, 'dataField', field);
            }
        }
        dataGrid.endUpdate();
        return columns;
    }

    listGetGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.chListService.getListGridColumns(this.vari[0], this.$scope, this.$compile);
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
        gridConfig.scrolling.columnRenderingMode = 'virtual';
        //gridConfig.scrolling.rowRenderingMode = 'virtual';
        gridConfig.height = 500;
        gridConfig.pageSize = 10;
        gridConfig.bindingOptions = {
            'dataSource':            'vm.results',
            'editing.allowUpdating': false,
            'editing.allowDeleting': 'vm.gridcanedit',
            'editing.allowAdding':   'vm.gridcanedit',
        };
        gridConfig.selection = {
            "mode": 'multiple'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info(`onContentReady start: ${new Date().getTime() - this.domain.startMs}`);
            $log.info('onContentReady', e);
            e.component.beginUpdate();
            superOnContentReady(e, true);

            if (this.domain.getChList().length > 0) {
                var dataGrid = getGridInstance(self.chListGridContainer);
                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;

                var lastSelectedRow = self.domain.getSelectedListRow();
                var keys = dataGrid.getSelectedRowKeys();

                let index = keys.length > 0 ? this.domain.getChList().findIndex(row => row.chnumber == keys[0].chnumber) : -1;
                if (index == -1 && lastSelectedRow == null) {
                    e.component.selectRowsByIndexes(0);
                    self.chRowData = e.component.getSelectedRowsData(0)[0];
                    self.domain.setSelectedListRow(self.chRowData);
                    this.domain.relatedChTypeAllowsEdit = this.getChTypeAllowEdit(this);
                    if (self.chPwAdmin.allowViewWdPriorToWcl == 'F' && self.isLowerThanWCL(self.chRowData)) {
                        $('#chDisposition').hide();
                    } else {
                        $('#chDisposition').show();
                    }
                } else if (lastSelectedRow) {
                    this.changeSelectedRow();
                    this.domain.relatedChTypeAllowsEdit = this.getChTypeAllowEdit(this);
                }

                if (self.mapSource) {
                    self.mapSource.filter(filter ? filter : null);
                    self.mapSource.sort(sortOptions ? sortOptions : null);

                    self.domain.setCurrentGridResults(self.mapSource.store()._array.slice());

                    let self_ = this;
                    if (filter || sortOptions) {
                        self_.mapSource.load()
                            .done(function (items) {
                                $log.info('My filtered datasource', items);
                                self_.domain.setCurrentGridResults(items);
                                if (!self_.firstLoad) {
                                    self_.domain.currentChRecordIndex = 0;
                                    self_.setRecord((self.domain.getCurrentGridResults()[self_.domain.currentChRecordIndex]), self.parentScope);
                                    self_.changeSelectedRow();
                                    // } else {
                                    //     self_.firstLoad = false;
                                }
                            });
                        // } else {
                        //     self_.firstLoad = false;
                    }
                }

                if (Object.keys(self.domain.getChData()).length == 0) {
                    self.loadSelectedListRow(self.domain.selectedListRow);
                }

                if (self.repaintGrid) { // grid isn't always loading showing all data
                    $log.info("repaint");
                    self.repaintGrid = false;
                    dataGrid.repaint();
                }
            }
            e.component.endUpdate();
            $log.info(`onContentReady end: ${new Date().getTime() - this.domain.startMs}`);
        };

        let superOnRowScroll = gridConfig.onRowScroll;
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            superOnRowScroll(e);
            if (e.currentDeselectedRowKeys.length > 0) {
                super.unlockCh(e.currentDeselectedRowKeys[0].chsn);
            }
            self.domain.clear();
            self.setPhysAcctButtons(e);
            self.domain.selectedRows = e.selectedRowsData;
            self.domain.rowCount = (self.domain.selectedRows ? self.domain.selectedRows.length : 0);
            self.setRecord((self.domain.getCurrentGridResults()[self.domain.currentChRecordIndex]), self.parentScope, true);
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
            // standard gridDoubleClick doesn't work, as we need both single & double click.
            // the only difference is whether or not we navigate to the new page
                if (this.clickTimer && this.lastRowCLickedId === e.rowIndex) {
                    clearTimeout(this.clickTimer);
                    this.clickTimer = null;
                    this.lastRowCLickedId = e.rowIndex;
                    // console.log('double');
                    self.listGridSelect(e.data, true);
                } else {
                    this.clickTimer = setTimeout(function () {
                    // console.log('single');
                        self.listGridSelect(e.data, false);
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
        gridConfig.stateStoring = self.ourInitGridStateStoring(self.chListGridContainer, self.chListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            $log.info(`onToolbarPreparing start: ${new Date().getTime() - this.domain.startMs}`);
            e.component.beginUpdate();
            getToolBarConfig(e, self, self.chListGridContainer, self.chListGenericName, self.gridConfigList, self.vari[0], self.qyeryButton, gridConfig.columns);
            let mr = {
                "location": "after",
                "widget":   "dxButton",
                "options":  {
                    "hint":    self.vari[0].REFRESH,
                    "icon":    "refresh",
                    "onClick": () => {
                        self.refreshData();
                    }
                }
            };
            e.toolbarOptions.items.push(mr);
            //Add pivot grid button
            self.findFormLoaded = {};
            activatePivotGrid(e, self.vari[0], self.findFormLoaded, 'chListPivot');
            e.component.endUpdate();
            $log.info(`onToolbarPreparing end: ${new Date().getTime() - this.domain.startMs}`);
        };
        return gridConfig;
    }

    ourInitGridStateStoring(gridContainer, genericConfigName) {
        let config = {
            "enabled":       true,
            "savingTimeout": 5000,
            "type":          'custom',
            "customLoad":    () => {
                $log.info("customLoad");
                return this.dataService.getGridLayout(this.getUser(), genericConfigName, null);
            },
            "customSave": (e) => {
                // remove custom fields from save.
                $log.info("customSave: ", e);
                for (let i = 0; i < e.columns.length; i++) {
                    if ( e.columns[i].name && e.columns[i].name.startsWith("AD-")) {
                        e.columns.splice(i, 1);
                    }
                }
                return this.dataService.setGridLayout(this.getUser(), genericConfigName, null, e);
            }
        };
        return config;
    }

    loadChListGrid(params, qsource) {
        if (qsource == 'QF') {
            this.domain.qfQuery = angular.copy(params);
        }
        this.domain.lastQuery = params;
        var self = this;
        //params = {}; //TODO - Remove
        if (params) {
            $log.info(`queryChList start: ${new Date().getTime() - this.domain.startMs}`);
            this.dataService.queryChList(params)
                .then(data => {
                    $log.info(`queryChList received: ${new Date().getTime() - this.domain.startMs}`);
                    $log.info('loadChListGrid Received: ', data);
                    getGridInstance(self.chListGridContainer).beginUpdate();
                    if (data.data.message && data.data.messageType != "INFO") {
                        this.messageDialogBoxService.show(data.data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        if (data.data.message) {
                            self.messageDialogBoxService.show(data.data.message, self.enums.MESSAGE_DIALOG_BOX.OK);
                        }
                        self.chListGridData = data.data.chList ? data.data.chList : [];
                        var columns = self.buildAdditionalGridColumns(self);
                        self.pivotGridConfig = updatePivotGridConfig(self.chListGridData, 'chListPivot', self, self.gridConfigList, 'chListPivotGeneric', columns);
                        self.pivotGridConfig.stateStoring = initGridStateStoring(self, 'chListPivot', 'chListPivotGeneric');
                        self.pivotGridConfig.pivotgridcontainer = "chListPivot";
                        self.pivotGridConfig.stategenericname = 'chListPivotGeneric';
                        self.mapSource = new DevExpress.data.DataSource({
                            "store":    self.chListGridData,
                            "paginate": false
                        });
                        self.domain.pwAdmin = data.data.chPwadmin;
                        self.chPwAdmin = data.data.chPwadmin;
                        self.setGridOptions();
                        self.domain.setChList(data.data.chList);
                        self.domain.currentChRecordIndex = 0;
                        self.firstLoad = true;
                        self.domain.setSelectedListRow(null);
                        self.repaintGrid = true;

                        if (data.data.chList && data.data.chList.length == 1 && params.previewQuery != true) {
                            self.listGridSelect(data.data.chList[0], true);
                        }
                    }
                    self.domain.listGridLoadModule = self.getCurrentModule(self.$state.current.name);
                    // var dataGrid = getGridInstance(self.chListGridContainer);
                    // dataGrid.refresh();
                    getGridInstance(self.chListGridContainer).endUpdate();
                });
        }
    }

    refreshData() {
        if (this.domain.lastQuery) {
            this.loadChListGrid(this.domain.lastQuery);
        }
    }

    listGridSelect(rowData, navigateToPage) {
        $log.info('listGridSelect', rowData);
        if (rowData) {
            //var rowData = e.key;
            self = this;
            this.domain.currentChRecordIndex = this.domain.currentGridResults.indexOf(rowData);
            this.domain.selectedListRow = this.domain.currentGridResults[this.domain.currentChRecordIndex];
            self.domain.setSelectedListRow(rowData);
            self.changeSelectedRow();
            self.domain.setChType({});

            let request = {
                "loginId":        self.userData.loginId,
                "businessUnit":   rowData.businessUnit,
                "chsn":           rowData.chsn,
                "chnumber":       rowData.chNumber,
                "securityGroups": self.userData.securityGroups,
                "siteCode":       self.userData.restrictSupplierSite,
                "supplierNumber": self.userData.restrictSupplier,
                "isChViewOnly":   navigateToPage ? rowData.isChViewOnly : true
            };
            this.dataService.getChRecord(request)
                .then(data => {
                    if (!data.message || data.messageType === 'INFO') {
                        self.domain.setChData(data.data);
                        super.setHeaderInfo(data.data.chRecord, this.parentScope);
                        this.domain.setChType(data.data.chRecord.chType);
                        if (navigateToPage) {
                            self.navigateToIdentificationTab(rowData);
                        }
                    }
                });
        }
    }

    loadSelectedListRow(selectedListRow) {
        // self.chsn = complainthandlingdomain.selectedListRow.chsn;
        if (selectedListRow) {
            let request = {
                "loginId":        this.userData.loginId,
                "businessUnit":   selectedListRow.businessUnit,
                "chsn":           selectedListRow.chsn,
                "chnumber":       selectedListRow.chNumber,
                "securityGroups": this.userData.securityGroups,
                "siteCode":       this.userData.restrictSupplierSite,
                "supplierNumber": this.userData.restrictSupplier,
                "isChViewOnly":   true
            };
            this.dataService.getChRecord(request)
                .then(data => {
                    if (!data.message || data.messageType === 'INFO') {
                        this.domain.setChData(data.data);
                        super.setHeaderInfo(data.data.chRecord, this.parentScope);
                        this.domain.setChType(data.data.chRecord.chType);
                    }
                });
        }
    }

    setPhysAcctButtons(e) {
        // chList.html uses selectedCheckedStatus == [x] to enable/disable buttons.
        //  All selected rows must match status or nothing is enabled
        this.selectedCheckedStatus = null;
        let elStatus = "";
        e.selectedRowsData.forEach(element => {
            elStatus = (element.checkedStatus == null) ? "" : element.checkedStatus.toUpperCase();
            if (this.selectedCheckedStatus == null && element.physicalAccountability) {
                this.selectedCheckedStatus = elStatus;
            } else if (elStatus != this.selectedCheckedStatus || !element.physicalAccountability) {
                this.selectedCheckedStatus = "";
            }
        });
    }

    createChRecCopy() {
        openCopyMultiChForm(this);
    }

    createChRecCopyAllowed() {
        if (this.domain.pwAdmin.allowMultipleCh == 'T' || this.domain.pwAdmin.allowCopyCh == 'T') {
            return true;
        }
        return false;
    }

    /**
     * TODO the commented code in checkoutDisabled, CheckInDisabled and unReleaseDisabled can be removed
     * once a security group setup is added for this purpose.
     * We do not want every user in the company to see these buttons.
     */
    checkOutDisabled() {
        return true; //(this.selectedCheckedStatus != 'I' || this.chPwAdmin.allowPhysicalAccountProcess != 'T');
    }

    checkInDisabled() {
        return true; //(this.selectedCheckedStatus != 'O' || this.chPwAdmin.allowPhysicalAccountProcess != 'T');
    }

    unReleaseDisabled() {
        return true; //(this.selectedCheckedStatus != 'R' || this.chPwAdmin.allowPhysicalAccountProcess != 'T');
    }

    navigateToIdentificationTab(rowData) {
        if (this.chPwAdmin.allowViewWdPriorToWcl == 'F' && this.isLowerThanWCL(rowData)) {
            $('#chDisposition').hide();
        } else {
            $('#chDisposition').show();
        }
        let params = { "chDTO": rowData, "fromState": this.fromState };
        $log.info('navigateToCaIdentification', params);
        this.navigateToIdentification(params);
    }

    isLowerThanWCL(rowData) {
        if (rowData.chStatus != 'WCL' && rowData.chStatus != 'CLS') {
            return true;
        }
        return false;
    }

    changeSelectedRow() {
        if (this.chPwAdmin.allowViewWdPriorToWcl == 'F' && this.isLowerThanWCL(this.domain.selectedListRow)) {
            $('#chDisposition').hide();
        } else {
            $('#chDisposition').show();
        }
        let dataGrid = getGridInstance(this.chListGridContainer);
        if (dataGrid) {
            if (this.domain.selectedRows && this.domain.selectedRows.length > 1) {
                dataGrid.selectRows(this.domain.selectedRows, false);
            } else {
                dataGrid.selectRows(this.domain.selectedListRow, false);
            }
            this.domain.selectedRows = dataGrid.getSelectedRowsData();
            this.domain.rowCount = (this.domain.selectedRows ? this.domain.selectedRows.length : 0);
            if (this.oldChRecordIndex != this.domain.currentChRecordIndex) {
                this.scrollToSelectedListRow(dataGrid, this.domain.currentChRecordIndex);
                this.oldChRecordIndex = this.domain.currentChRecordIndex;
            }
        }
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

    updateListView() {
        this.isDetailView = (this.listViewType == 'detail');
    }

    loadSfeQuery(workOrder) {
        if (this.domain.sfeWorkOrder != workOrder) {
            this.domain.sfeWorkOrder = workOrder;
            let params = {};
            let tempCondition = {};
            let crit = [ tempCondition ];

            params.queryType = "CH";
            tempCondition.columnValue = 121;
            tempCondition.operationValue = "1";
            tempCondition.criteriaValue = [ this.domain.sfeWorkOrder.workOrder ];
            let q = {
                "conditions": crit
            };
            params.conditions = JSON.stringify(q);
            params.ignoreSupplierRestriction = true;

            this.domain.setChList({});
            this.domain.currentGridResults = [];
            this.domain.query = params;
        }
        this.domain.sfeOperation = this.domain.externalDomain.currentOperationInfo;
        this.domain.sfeClockState = this.domain.externalDomain.sfeClockState;
        this.domain.externalCreateFlag = (this.domain.externalDomain.currentOperationInfo.woOperationStepRecord && this.domain.externalDomain.currentOperationInfo.woOperationStepRecord.launchExternalType == 'N' && this.domain.externalDomain.currentOperationInfo.woOperationStepRecord.operationStatus != 'C') ? true : false;
    }
}

export default ChListController;
