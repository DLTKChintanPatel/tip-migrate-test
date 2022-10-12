// LINT_TAG 23F59EEE0F055972A59ECB69AB5CD6BDE1C1CD41D35B4D9D22055066187F3DD1
'use strict';
import $log from 'hlog';
import NonconformanceController from '../nonconformance.controller';
import GridController from '../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig, gridGetSelectedRowsDataAll } from '../../grid/grid.controller';
import { openCopyMultiNcForm } from '../../common/copyMultiNcForm/copyMultiNcForm.controller';
import { openMassReassCommForNcCa } from '../../common/massReassCommForNcCa/massReassCommForNcCa.controller';
import { setupConditionFormat, openConditionFormat } from '../../common/conditionFormat/conditionFormat.controller';
import { openLoginIdFindForm } from '../../common/loginIdFindForm/loginIdFindForm.controller';
import { openLocationFindForm } from '../../common/locationFindForm/locationFindForm.controller';
import { runClockOn } from '../../common/sfeClock/sfeClock.controller';
import moment from 'moment';
import lodash from 'lodash';

class NcListController extends NonconformanceController {
    constructor(ncListService, dataService, $state, nonconformancedomain, $stateParams, $q, $scope, $compile, $location, $timeout, shopfloorexecutiondomain, $window, messageDialogBoxService) {
        super('ncList', dataService, nonconformancedomain, ncListService, $state, $stateParams, $q, $scope, $compile, $timeout, messageDialogBoxService);

        this.location = $location;
        this.fromState = $stateParams.fromState;
        if ($stateParams.data) {
            this.passedQuery = $stateParams.data.params;
            $log.info("passedQuery: ", this.passedQuery);
        }
        this.ncListService = ncListService;
        this.filter = null;
        this.sortOptions = null;
        this.ncListGridContainer = 'ncListGridContainer';
        this.ncListGenericName = this.enums.NONCONFORMANCE_LIST_GENERIC_NAME;
        this.internalUserOrAdmin = (this.userData.restrictSupplier == null ? true : false);
        this.parentScope = $scope.$parent.$parent.vm;
        this.pivotGridConfig = null;
        this.ncPwAdmin = this.domain.pwAdmin;
        this.domain.setProcessEnabled(false);
        this.selectedCheckedStatus = null;
        this.repaintGrid = false;
        this.clickTimer = null;
        this.lastRowCLickedId = null;
        this.$scope = $scope;
        this.$compile = $compile;
        this.win = $window;
        this.formattingConditions = [];
        this.domain.findFormLoaded = {};
        this.loadPivotGrid = true;
        this.pivotGridContainer = this.enums.NC_LIST_PIVOT_CONTAINER;
        this.pivotGridGenericName = this.enums.NC_LIST_PIVOT_GENERIC_NAME;

        // Need to handle loading of grid differently when we're in sfeNonconformance vs nonconformance.
        //   In sfeNonconformance we want to load all NC's with the WO # on the current SFE WorkOrder.
        // Also want to force a reload of NC list when we switch back to NC from SFE
        let prevState = this.$state.previousState.name;
        if (this.domain.listGridLoadModule != this.getCurrentModule(this.$state.current.name) && (prevState.includes("sfenonconformance") || !prevState.includes("app.nonconformance"))) {
            this.domain.setNcList([]);
            this.domain.query = '';
            this.domain.sfeWorkOrder = {};
            this.domain.sfeOperation = {};
        }

        // as we add in more external links, we'll want to conditional assign of externalDomain
        if (this.domain.isShopFloorNc) {
            this.domain.externalDomain = shopfloorexecutiondomain;
            if (this.domain.externalDomain) {
                this.domain.externalDomain.tab = 'NC';
                if (this.isDisabledFromSFE()) {
                    this.domain.userHasEditAccess = false;
                }
            }
        } else {
            this.domain.externalDomain = null;
        }

        if (this.domain.isShopFloorNc && this.domain.externalDomain && this.userData.menuAccessMap.NCfrmNcProcess65 && this.userData.menuAccessMap.NCfrmNcProcess65 != 'N' && !this.objectIsEmpty(this.domain.externalDomain.selectedWorkOrderData)) {
            this.loadSfeQuery(this.domain.externalDomain.selectedWorkOrderData);
            // this.loadNcListGrid( this.domain.query );
        }

        this.firstLoad = true;
        this.listViewType = 'summary';

        this.qyeryButton = false;
        let self = this;
        if (this.vari) {
            this.ncListGridConfig = this.listGetGridConfig(this);
        } else {
            $scope.$on('LANGUAGE_READY', function () {
                self.vari = self.dataService.returnLanguage();
                self.ncListGridConfig = self.listGetGridConfig(self);
            });
        }

        $scope.$on('CONDITIONFORMAT_READY', function (event, val) {
            setupConditionFormat(self, "NC");
        });

        $scope.$on('tip:logout', () => {
            $log.info("nclist tip:logout");
            this.removeOrAddListeners(false);
            var doLogout = this.cleanup("tip:logout");
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout && window.localStorage.getItem('ssoapproverlogin')  ==  "true") {
                this.samlUserLogout();
            } else if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });

        this.autoLoad = (this.domain.getNcList().length > 0 || this.passedQuery || this.isLineItemUpdate()) ? false : true;
        this.addCol = {};
        this.addCol.showLine = { "val": false, "display": "SHOW_LINE_DET" };
        this.addCol.showTrace = { "val": false, "display": "SHOW_TRACE" };
        this.addCol.limitToLevelOne = { "val": undefined, "display": "LIMIT_TO_LEVEL_ONE" };
        this.queryArg = {
            "queryType":    'NC',
            "accessName":   '',
            "useDefault":   true,
            "loadFunction": this.loadNcListGrid,
            "autoLoad":     this.autoLoad,
            "ctx":          this,
            "addCol":       this.addCol
        };

        this.ncListGridData = [];
        this.activate();
        if (this.domain.lastQuery && this.isLineItemUpdate() && !this.passedQuery && !this.domain.isShopFloorNc && this.domain.showLine) {
            this.refreshData();
        } else if (this.passedQuery) {
            this.mapSource = null;
            this.loadNcListGrid(this.passedQuery);
            this.passedQuery = null;
        } else if (this.domain.getNcList().length > 0) {
            this.ncListGridData = this.domain.getNcList();
            this.mapSource = new DevExpress.data.DataSource({
                "store":    this.ncListGridData,
                "paginate": false,
                "pageSize": 8
            });
            this.timeout(() => {
                this.setPivotGridConfig();
            }, 100);
        } else {
            var params;
            if (this.domain.query) {
                this.queryArg.autoLoad = false;
                params = this.domain.query;
                this.loadNcListGrid(params);
            }
        }

        this.ncListgridCanEdit = this.gridCanEdit;
        this.gridcanexport = false;
        this.userData = dataService.getUser().getUserData();
        this.domain.setIsStateFromNcUIConfig(false);

        if (!this.ncTypeKeyList) {
            this.ncTypeKeyList = [];
            this.getNcTypeKeyList();
        }
        this.hidePhysicalAccountability = true;
        this.disablePhysicalAccountability = true;
        this.domain.stateToReturn = lodash.get($stateParams, 'data.params.isEnabledDoneButton') ? lodash.get($stateParams, 'data.params.stateToReturn') : null;

        //this.loadNcListGrid();

        $('#ncDisposition').show();

        $scope.$on('SEND_QB_PREP', function () {
            $log.info("Broadcast for prep_querybuilder");
            $scope.$broadcast("PREP_QUERYBUILDER", self.queryArg);
        });

        $scope.$on('NC_RECORD_CHANGED', function () {
            let ncTypeCode = self.domain.ncData.ncType;
            let ncTypeRevision = self.domain.ncData.ncTypeRev;
            self.changeSelectedRow();
            self.loadNCTypeObject(ncTypeCode, ncTypeRevision);
        });

        $scope.$on('SFE_RECORD_CHANGED', function () {
            self.loadSfeQuery(self.domain.externalDomain.selectedWorkOrderData);
            self.domain.setSelectedListRow(null);
            if (self.domain.query) {
                self.loadNcListGrid(self.domain.query);
            }
        });
        // $scope.$on( 'NC_RECORD_SAVE', () => {
        //     self.saveData();
        // } );
    }

    setGridOptions() {
        let datagrid = getGridInstance(this.ncListGridContainer);
        if (this.domain && this.domain.pwAdmin && this.domain.pwAdmin.alwProcessGridExport == 'T') {
            datagrid.option("export.enabled", true);
        } else {
            datagrid.option("export.enabled", false);
        }
        if (this.domain && this.domain.pwAdmin && this.domain.pwAdmin.alwProcessRptPrint == 'T') {
            datagrid.option("selection.mode", "multiple");
        } else {
            datagrid.option("selection.mode", "single");
        }
        datagrid.repaint();
    }

    drilldownAssignedTo(index) {
        let datagrid = getGridInstance(this.ncListGridContainer);
        let key = datagrid.getKeyByRowIndex(index);
        if (key) {
            datagrid.byKey(key).then(data => {
                this.domain.findFormLoaded.infoDrillDown = true;
                setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
                    this.viewInfoDrilldown(data.ncWhoResp, this.vari[0].ASSIGNED_TO, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
                }, 0);
            });
        }
    }

    drilldownAuthor(index) {
        let datagrid = getGridInstance(this.ncListGridContainer);
        let key = datagrid.getKeyByRowIndex(index);
        if (key) {
            datagrid.byKey(key).then(data => {
                this.domain.findFormLoaded.infoDrillDown = true;
                setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
                    this.viewInfoDrilldown(data.ncInspector, this.vari[0].AUTHOR, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
                }, 0);
            });
        }
    }

    drilldownCheckedOutBy(index) {
        let datagrid = getGridInstance(this.ncListGridContainer);
        let key = datagrid.getKeyByRowIndex(index);
        if (key) {
            datagrid.byKey(key).then(data => {
                this.domain.findFormLoaded.infoDrillDown = true;
                setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
                    this.viewInfoDrilldown(data.checkedOutBy, this.vari[0].CHECKED_OUT_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
                }, 0);
            });
        }
    }

    drilldownCheckedInBy(index) {
        let datagrid = getGridInstance(this.ncListGridContainer);
        let key = datagrid.getKeyByRowIndex(index);
        if (key) {
            datagrid.byKey(key).then(data => {
                this.domain.findFormLoaded.infoDrillDown = true;
                setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
                    this.viewInfoDrilldown(data.checkedInBy, this.vari[0].CHECKED_IN_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
                }, 0);
            });
        }
    }

    drilldownReleasedBy(index) {
        let datagrid = getGridInstance(this.ncListGridContainer);
        let key = datagrid.getKeyByRowIndex(index);
        if (key) {
            datagrid.byKey(key).then(data => {
                this.domain.findFormLoaded.infoDrillDown = true;
                setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
                    this.viewInfoDrilldown(data.releasedBy, this.vari[0].RELEASED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
                }, 0);
            });
        }
    }

    getCurrentModule(current) {
        // looking for root routing (nonconformance vs shopfloorexecution )
        //  ie. app.nonconformance.nclist to app.shopfloorexecution.sfenonconformance.sfenclist
        let s1 = current.split('.');
        return s1[1];
    }

    listGetGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.ncListService.getListGridColumns(this.vari[0], this.$scope, this.$compile);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.paging = {
            "enabled":  false,
            "pageSize": 8
        };
        gridConfig.scrolling.columnRenderingMode = 'virtual';
        // gridConfig.scrolling.rowRenderingMode = 'virtual';
        // gridConfig.scrolling.mode = 'infinite';
        gridConfig.height = 500;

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
            $log.info('ncList onContentReady', e);
            e.component.beginUpdate();
            superOnContentReady(e, true);

            if (self.domain.getNcList() && self.domain.getNcList().length > 0 && self.firstLoad) {
                self.firstLoad = false;
                self.filter = e.component.getCombinedFilter();
                $log.info('filter', self.filter);
                self.sortOptions = e.component.getDataSource() ? e.component.getDataSource().sort() : null;
                e.component.pageIndex(0);
                var lastSelectedRow = self.domain.getSelectedListRow();
                var keys = e.component.getSelectedRowKeys();
                if (keys.length == 0 && lastSelectedRow == null) {
                    e.component.selectRowsByIndexes(0);
                    self.ncRowData = e.component.getSelectedRowsData(0)[0];
                    self.domain.setSelectedListRow(self.ncRowData);
                    if (self.ncPwAdmin.allowViewWdPriorToWcl == 'F' && self.isLowerThanWCL(self.ncRowData)) {
                        $('#ncDisposition').hide();
                    } else {
                        $('#ncDisposition').show();
                    }
                    this.domain.relatedNcTypeAllowsEdit = this.getNcTypeAllowEdit(this);
                } else if (lastSelectedRow) {
                    self.changeSelectedRow();
                    this.domain.relatedNcTypeAllowsEdit = this.getNcTypeAllowEdit(this);
                }

                if (self.mapSource) {
                    self.mapSource.filter(self.filter ? self.filter : null);
                    self.mapSource.sort(self.sortOptions ? self.sortOptions : null);
                    self.domain.setCurrentGridResults(self.mapSource.store() ? self.mapSource.store()._array : []);

                    let self_ = this;
                    if (self.filter || self.sortOptions) {
                        self_.mapSource.load()
                            .done(function (items) {
                                $log.info('My filtered datasource', items);
                                self_.domain.setCurrentGridResults(items);
                                if (!self_.domain.selectedRowsData || self_.domain.currentGridResults.indexOf(self_.domain.selectedRowsData) < 0) {
                                    self_.domain.currentRecordIndex = 0;
                                    self_.domain.selectedRowsData = self_.domain.currentGridResults[0];
                                }
                                self_.changeSelectedRow();
                            });
                    }
                }

                if (Object.keys(self.domain.getNcData()).length == 0) {
                    self.ncRowData = self.domain.selectedListRow;
                    self.domain.setSelectedListRow(this.ncRowData);
                    self.loadSelectedListRow(self.domain.selectedListRow);
                }

                if (self.ncListGridData && self.ncListGridData.length == 1 && (!this.domain.lastQuery || this.domain.lastQuery.previewQuery != true) && self.autoSelectFirst) {
                    self.autoSelectFirst = false;
                    self.listGridSelect(self.ncListGridData[0], true);
                }

                if (self.repaintGrid) { // grid isn't always loading showing all data
                    $log.info("repaint grid");
                    self.repaintGrid = false;
                    e.component.repaint();
                }
            } else if (self.domain.getNcList() && self.domain.getNcList().length > 0) {
                let newFilter = e.component.getCombinedFilter();
                let newSortOptions = e.component.getDataSource() ? e.component.getDataSource().sort() : null;
                if (JSON.stringify(newFilter) !== JSON.stringify(self.filter) || JSON.stringify(newSortOptions) !== JSON.stringify(self.sortOptions)) {
                    self.sortOptions = newSortOptions;
                    self.filter = newFilter;
                    if (self.mapSource) {
                        self.mapSource.filter(self.filter ? self.filter : null);
                        self.mapSource.sort(self.sortOptions ? self.sortOptions : null);
                        self.domain.setCurrentGridResults(self.mapSource.store() ? self.mapSource.store()._array : []);
                        let self_ = this;
                        if (newFilter || newSortOptions) {
                            self_.mapSource.load()
                                .done(function (items) {
                                    $log.info('My filtered datasource', items);
                                    self_.domain.setCurrentGridResults(items);
                                    if (!self_.domain.selectedRowsData || self_.domain.currentGridResults.indexOf(self_.domain.selectedRowsData) < 0) {
                                        self_.domain.currentRecordIndex = 0;
                                        self_.domain.selectedRowsData = self_.domain.currentGridResults[0];
                                    }
                                    self_.changeSelectedRow();
                                });
                        }
                    }
                }
            }
            e.component.endUpdate();
            $log.info(`ncList onContentReady end: ${new Date().getTime() - this.domain.startMs}`);
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            if (e.currentDeselectedRowKeys.length > 0) {
                super.unlockNc(e.currentDeselectedRowKeys[0].ncsn, true);
                if (self.domain.getNcData().ncsn == e.currentDeselectedRowKeys[0].ncsn) {
                    self.domain.clear();
                }
            }
            this.domain.allSelectedListRows = e.selectedRowsData;
            self.setPhysAcctButtons(this.domain.allSelectedListRows);
            self.listGridSelect(e.currentSelectedRowKeys[0], false, true);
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
                    if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                        self.listGridSelect(e.data, true);
                    }
                } else {
                    this.clickTimer = setTimeout(function () {
                        if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                            self.listGridSelect(e.data, false, true);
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
        gridConfig.onRowPrepared = (e) => {
            $log.info('onRowPrepared', e);
            if (e.rowType == 'data') {
                self.formatRows(e);
            }
        };
        gridConfig.stateStoring = self.ourInitGridStateStoring(self.ncListGridContainer, self.ncListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.ncListGridContainer, self.ncListGenericName, self.gridConfigList, self.vari[0], self.qyeryButton);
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

            //Add conditional formatting icons
            let settings = {
                "location": "after",
                "widget":   "dxButton",
                "options":  {
                    "hint":     self.vari[0].CONDITIONAL_FORMATTING,
                    "disabled": false,
                    "icon":     "fa fa-dashboard",
                    "onClick":  function () {
                        self.openConditionalFormattingModal();
                    },
                }
            };

            e.toolbarOptions.items.unshift(settings);

            //Add pivot grid button
            activatePivotGrid(e, self.vari[0], self.domain.findFormLoaded, 'ncListPivot');
        };
        gridConfig.customizeExportData = (columns, rows) => {
            // this is a deprecated method, but continuing with this as system does not have ExcelJS package
            rows.forEach((row) => {
                if (row.rowType == 'data') {
                    let rowValues = row.values;
                    columns.forEach((column, i) => {
                        if (column.format && column.format.formatter) {
                            rowValues[i] = column.format.formatter(rowValues[i]);
                        }
                    });
                }
            });
        };
        return gridConfig;
    }

    ourInitGridStateStoring(gridContainer, genericConfigName) {
        let config = {
            "enabled":       true,
            "savingTimeout": 5000,
            "type":          'custom',
            "customLoad":    () => {
                return this.dataService.getGridLayout(this.getUser(), genericConfigName, null);
            },
            "customSave": (e) => {
                // remove custom fields from save.
                let f = angular.copy(e);
                for (let i = f.columns.length - 1; i >= 0; i--) {
                    if ( f.columns[i].name && f.columns[i].name.startsWith("AD-")) {
                        f.columns.splice(i, 1);
                    }
                }
                return this.dataService.setGridLayout(this.getUser(), genericConfigName, null, f);
            }
        };
        return config;
    }

    openConditionalFormattingModal() {
        openConditionFormat();
    }

    loadNcListGrid(params, qsource, selectedRow) {
        if (qsource == 'QF') {
            this.domain.qfQuery = angular.copy(params);
        }
        this.domain.showLine = this.queryArg.addCol.showLine.val;
        this.domain.lineItemUpdated = false;
        this.domain.lastQuery = params;
        var self = this;
        if (params) {
            params.supplierSiteCodeMap = this.userData.supplierSiteCodeMap;
            $log.info(`queryNcList start: ${new Date().getTime() - this.domain.startMs}`);
            this.ncListGridData = this.dataService.queryNcList(params).then(result => {
                $log.info(`queryNcList received: ${new Date().getTime() - this.domain.startMs}`);
                $log.info('loadNcListGrid Received: ', result);
                let data = result.data;
                if (data.message && data.messageType != "INFO") {
                    self.messageDialogBoxService.show(data.message, self.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.message) {
                        self.messageDialogBoxService.show(data.message, self.enums.MESSAGE_DIALOG_BOX.OK);
                    }
                    self.pivotGridConfig = {};
                    self.loadPivotGrid = false;
                    let datagrid = getGridInstance(this.ncListGridContainer);
                    datagrid.beginUpdate();
                    self.ncListGridData = data.ncList ? data.ncList : [];
                    self.updateDateGridColumnsToMapSource(self);
                    self.mapSource = new DevExpress.data.DataSource({
                        "store":    self.ncListGridData,
                        "paginate": false,
                        "pageSize": 8
                    });
                    self.domain.pwAdmin = data.ncPwadmin;
                    self.ncPwAdmin = data.ncPwadmin;
                    self.setGridOptions();
                    self.domain.setNcList(self.ncListGridData);
                    self.domain.currentRecordIndex = 0;
                    self.domain.setSelectedListRow(null);
                    self.ncRowData = null;
                    self.firstLoad = true;
                    self.domain.setNcData({});
                    self.repaintGrid = false;
                    if (self.ncListGridData && self.ncListGridData.length == 1 && params.previewQuery != true) {
                        self.autoSelectFirst = true;
                        // self.listGridSelect(self.ncListGridData[0], true);
                    }
                    datagrid.endUpdate();

                    self.timeout(() => {
                        self.loadPivotGrid = true;
                        self.setPivotGridConfig();
                    }, 100);
                }
                self.domain.listGridLoadModule = self.getCurrentModule(self.$state.current.name);
                // var dataGrid = getGridInstance(self.ncListGridContainer);
                // dataGrid.refresh();
            });
        }
    }

    refreshData() {
        if (this.domain.lastQuery) {
            this.loadNcListGrid(this.domain.lastQuery);
        }
    }

    listGridSelect(rowData, navigateToPage, hideLoadPanel) {
        $log.info('listGridSelect', rowData);
        if (rowData) {
            self = this;
            this.domain.currentNcRecordIndex = this.domain.currentGridResults.indexOf(rowData);
            this.domain.selectedListRow = this.domain.currentGridResults[this.domain.currentNcRecordIndex];
            self.domain.setSelectedListRow(rowData);
            self.changeSelectedRow();
            self.domain.setNcType({});
            this.domain.ncTypeObject = null;
            setTimeout(function () {
                let request = {
                    "loginId":        self.userData.loginId,
                    "businessUnit":   self.userData.businessUnit,
                    "ncsn":           rowData.ncsn,
                    "ncnumber":       rowData.ncNumber,
                    "securityGroups": self.userData.securityGroups,
                    "isNcViewOnly":   rowData.isNcViewOnly
                };
                self.dataService.getNcRecord(request, hideLoadPanel)
                    .then(data => {
                        if (!data.message || data.messageType === 'INFO') {
                            self.domain.setNcData(data.data);
                            super.setHeaderInfo(data.data.ncRecord, self.parentScope);
                            self.domain.relatedNcTypeAllowsEdit = self.getNcTypeAllowEdit(self);
                            self.clearSelectedLetterAndLine();
                            if (data.data.ncRecord) {
                                self.loadNCTypeObject(data.data.ncRecord.ncType, data.data.ncRecord.ncTypeRev, navigateToPage, rowData, hideLoadPanel);
                                if (self.userData.restrictSupplier && self.domain.defaultContacts.length == 0) {
                                    self.getDefaultContacts(data.data.ncRecord);
                                }
                            }
                        }
                    });
            }, 600);
        }
    }

    loadNCTypeObject(ncType, ncTypeRev, navigateToPage, rowData, hideLoadPanel) {
        let params = {
            "typeCode":     ncType,
            "businessUnit": this.userData.businessUnit,
            "typeRev":      ncTypeRev
        };
        this.dataService.nonconformanceGetNcType(params, hideLoadPanel)
            .then( data => {
                $log.info( 'Received: ', data.data );
                if ( data.data.message ) {
                    this.$state.go( 'error', { "data": data.data.message } );
                } else {
                    this.domain.setNcType(data.data.ncType);
                    this.domain.ncTypeObject = data.data.ncType;
                    this.domain.ncTypeExt = data.data.ncTypeExt;
                    if (navigateToPage && rowData) {
                        self.navigateToIdentificationTab(rowData);
                    }
                }
            });
    }

    loadSelectedListRow(selectedListRow) {
        // self.ncsn = nonconformancedomain.selectedListRow.ncsn;
        $log.info("loadSeletedListRow");
        if (selectedListRow) {
            let request = {
                "loginId":        this.userData.loginId,
                "businessUnit":   this.userData.businessUnit,
                "ncsn":           selectedListRow.ncsn,
                "ncnumber":       selectedListRow.ncNumber,
                "securityGroups": this.userData.securityGroups,
                "siteCode":       this.userData.restrictSupplierSite,
                "supplierNumber": this.userData.restrictSupplier,
                "isNcViewOnly":   true
            };
            this.dataService.getNcRecord(request)
                .then(data => {
                    if (!data.message || data.messageType === 'INFO') {
                        this.domain.setNcData(data.data);
                        this.clearSelectedLetterAndLine();
                        super.setHeaderInfo(data.data.ncRecord, this.parentScope);
                        this.loadNCTypeObject(data.data.ncRecord.ncType, data.data.ncRecord.ncTypeRev);
                        this.lockStatusCheck(data.data.ncRecord.ncsn);
                    }
                });
        }
    }

    lockStatusCheck(ncsn) {
        this.checkRecordLockStatus(ncsn).then( data => {
            if (!this.objectIsEmpty(data)) {
                if (data.message) {
                    this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if (data.isLocked && data.lockedBy != this.userData.loginId) {
                    let warningMessage = this.generateRecordLockInfoMessage(data);
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (this.notificationService) {
                        this.notificationService.subscribe("NC" + ncsn + this.userData.businessUnit, this);
                    }
                }
            }
        });
    }

    getDefaultContacts(ncRecord) {
        if (ncRecord && ncRecord.ncSupplier) {
            let params = {
                "supplier":     ncRecord.ncSupplier,
                "siteCode":     this.isNullOrEmpty(ncRecord.siteCode) ? this.userData.businessUnitObj.defaultSiteCode : ncRecord.siteCode,
                "businessUnit": ncRecord.businessUnit
            };

            this.dataService.getSupplierDefaultContacts(params).then(data => {
                if (data.data.message) {
                    this.warningMessage = this.vari[0].VIEW_PERSON_APPR_GRP;
                    angular.element('#warningMessNc').modal('show');
                } else {
                    if (data.data.contactList.length > 0) {
                        this.domain.defaultContacts[0] = data.data.contactList[0];
                        if (data.data.contactList[1]) {
                            this.domain.defaultContacts[1] = data.data.contactList[1];
                        }
                    }
                }
            });
        }
    }

    setPhysAcctButtons(e) {
        // ncList.html uses selectedCheckedStatus == [x] to enable/disable buttons.
        //  All selected rows must match status or nothing is enabled
        this.selectedCheckedStatus = null;
        let elStatus = "";
        this.hidePhysicalAccountability = false;
        e.forEach(element => {
            // check status
            elStatus = (element.checkedStatus == null) ? "" : element.checkedStatus.toUpperCase();
            if (this.selectedCheckedStatus == null && element.physicalAccountability) {
                this.selectedCheckedStatus = elStatus;
            } else if (elStatus != this.selectedCheckedStatus || !element.physicalAccountability || element.ncStatus == "VD") {
                this.selectedCheckedStatus = "";
            }
            //check type for visibility
            let type = this.ncTypeKeyList[element.ncType];
            if (!type || !type.physicalAccountability || type.physicalAccountability != "T") {
                this.hidePhysicalAccountability = true;
            }
        });
    }

    createNcRecCopy() {
        this.domain.findFormLoaded.copyMultiNc = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            openCopyMultiNcForm(this);
        }, 0);
    }

    createNcRecCopyAllowed() {
        if (this.domain.pwAdmin.allowMultipleNc == 'T' || this.domain.pwAdmin.allowCopyNc == 'T') {
            return true;
        }
        return false;
    }

    massCommentsReassignEnable() {
        if (this.domain.pwAdmin.allowMassComments == 'T') {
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
        return (this.selectedCheckedStatus != 'I');
    }

    checkInDisabled() {
        return (this.selectedCheckedStatus != 'O');
    }

    unReleaseDisabled() {
        return (this.selectedCheckedStatus != 'R');
    }

    checkOutSelected() {
        $log.info("checkOutSelected");
        this.physAcctStatus = "O";
        this.physAcctObj = {};
        angular.element('#physicalAccountablilityConfirmation').modal('show');
    }

    checkInSelected() {
        $log.info("checkInSelected");
        this.physAcctStatus = "I";
        this.physAcctObj = {};
        angular.element('#physicalAccountablilityConfirmation').modal('show');
    }

    releaseSelected() {
        $log.info("releaseSelected");
        this.physAcctStatus = "R";
        this.physAcctObj = {};
        angular.element('#physicalAccountablilityConfirmation').modal('show');
    }

    unReleaseSelected() {
        $log.info("unReleaseSelected");
        this.physAcctStatus = "U";
        this.physAcctObj = {};
        angular.element('#physicalAccountablilityConfirmation').modal('show');
    }

    massUpdatePhysAcct() {
        let status = this.physAcctStatus;
        let rows = gridGetSelectedRowsDataAll(this.ncListGridContainer);

        if (rows.length > 0) {
            let params = {
                "loginId":       this.userData.loginId,
                "businessUnit":  this.userData.businessUnit,
                "checkedStatus": status,
                "locationCode":  this.physAcctObj.locationCode,
                "comments":      this.physAcctObj.paComments,
                "ncsn":          [],
            };

            rows.forEach(element => {
                params.ncsn.push(element.ncsn);
            });

            this.dataService.updateNcPhysicalAccountability(params)
                .then(data => {
                    if (data.data.message) {
                        this.warningMessage = data.data.message;
                        angular.element('#warningMessNcList').modal('show');
                    } else {
                        this.emptyHeaderInfo(this.parentScope);
                        //clear past selected
                        this.domain.selectedListRow = null;
                        this.refreshData();
                    }
                });
        }
    }

    clearPhysComments() {
        this.physAcctObj.paComments = "";
    }

    clearPhysLocation() {
        this.physAcctObj.locationCode = "";
    }

    navigateToIdentificationTab(rowData) {
        if (this.ncPwAdmin.allowViewWdPriorToWcl == 'F' && this.isLowerThanWCL(rowData)) {
            $('#ncDisposition').hide();
        } else {
            $('#ncDisposition').show();
        }
        let params = { "ncDTO": rowData, "fromState": this.fromState };
        $log.info('navigateToCaIdentification', params);
        this.navigateToIdentification(params);
    }

    isLowerThanWCL(rowData) {
        if (rowData && rowData.ncStatus != 'WCL' && rowData.ncStatus != 'CLS') {
            return true;
        }
        return false;
    }

    changeSelectedRow() {
        if (this.ncPwAdmin.allowViewWdPriorToWcl == 'F' && this.isLowerThanWCL(this.domain.selectedListRow)) {
            $('#ncDisposition').hide();
        } else {
            $('#ncDisposition').show();
        }
        let dataGrid = getGridInstance(this.ncListGridContainer);
        if ( dataGrid ) {
            if (this.domain.allSelectedListRows && this.domain.allSelectedListRows.length > 1) {
                dataGrid.selectRows( this.domain.allSelectedListRows, false );
            } else {
                dataGrid.selectRows(this.domain.getSelectedListRow(), false);
            }
            this.scrollToSelectedListRow(dataGrid, this.domain.currentGridResults.indexOf(this.domain.selectedListRow));
        }
        let ncData = this.domain.getNcData();
        let ncRec = ncData ? ncData.ncRecord : {};
        this.clearSelectedLetterAndLine();
        if (ncRec != undefined) {
            super.setHeaderInfo(ncRec, this.parentScope);
        }
    }

    // www.devexpress.com/Support/Center/Question/Details/T501746/dxdatagrid-how-to-scroll-to-the-selected-row-on-another-page
    scrollToSelectedListRow(dataGrid, rowIndex) {
        if (rowIndex >= 0) {
            let pgSize = dataGrid.pageSize();
            let pageIndex = Math.floor(rowIndex / pgSize);
            let gridPageIndex = dataGrid.pageIndex();
            if (pageIndex != gridPageIndex && pageIndex != (gridPageIndex + 1)) {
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
            let tempCondition = {
                "relation":   "AND",
                "conditions": [
                    {
                        "columnValue":    121,
                        "operationValue": "1",
                        "criteriaValue":  [ this.domain.sfeWorkOrder.workOrder ]
                    },
                    {
                        "columnValue":    132,
                        "operationValue": "20",
                        "criteriaValue":  [ "VD" ]
                    }
                ]
            };
            let crit = [ tempCondition ];

            params.queryType = "NC";
            let q = {
                "conditions": crit
            };
            params.conditions = JSON.stringify(q);
            params.ignoreSupplierRestriction = true;
            params.includeFailChain = true;

            this.domain.setNcList({});
            this.domain.currentGridResults = [];
            this.domain.query = params;
        }
        this.domain.sfeOperation = this.domain.externalDomain.currentOperationInfo;
        this.domain.sfeClockState = this.domain.externalDomain.sfeClockState;
        this.domain.externalCreateFlag = (this.domain.externalDomain.currentOperationInfo.woOperationStepRecord && this.domain.externalDomain.currentOperationInfo.woOperationStepRecord.launchExternalType == 'N' && this.domain.externalDomain.currentOperationInfo.woOperationStepRecord.operationStatus != 'C') ? true : false;
    }

    cleanup(eventType, event) {
        $log.info("cleanup eventType =" + eventType);
        var doLogout = true;
        switch (eventType) {
            case "stateChange":
                this.goingToStateWithoutSaving = super.getGoingToState();
                this.goingToStateParam = super.getGoingToStateParams();
                if (event && this.domain.isShopFloorNc &&
                !this.alreadyWarnedForClockOn &&
                (this.goingToStateWithoutSaving.includes("app.shopfloorexecution.sfenonconformance"))) {
                    if (this.userData.businessUnitObj.gBusinessUnitExt.sfeClockOnAutoPrompt === "T") {
                        this.doExtendChecks = true;
                        runClockOn( this.userData.loginId, this.domain.externalDomain, this).then( result => {
                            if (result.lessSerialValidationFailed) {
                                return;
                            }
                            this.alreadyWarnedForClockOn = true;
                            if ( result.clockedOn ) {
                                this.getClockState();
                            }
                            this.timeout(() => {
                                this.$state.go(this.goingToStateWithoutSaving, this.goingToStateParam);
                            }, 100);
                        });
                    } else {
                        this.$state.go(this.goingToStateWithoutSaving, this.goingToStateParam);
                    }
                    event.preventDefault();
                    break;
                } else {
                    super.cleanup();
                    $log.info("goingtostate=", super.getGoingToState());
                    // this.saveData();
                    if ((!super.getGoingToState().includes("app.nonconformance"))) {
                        if (this.domain.getNcData() && this.domain.getNcData().ncsn > 0) {
                            super.unlockNc(this.domain.getNcData().ncsn, true);
                        }
                    }
                    doLogout = false;
                }
                break;
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler": {
                super.cleanup("unloadHandler");
                break;
            }
            case "tip:logout": {
                $log.info("unloadHandler");
                super.cleanup();
                if (this.domain.getNcData() && this.domain.getNcData().ncsn > 0) {
                    super.unlockNc(this.domain.getNcData().ncsn, true);
                }
                doLogout = false;
                break;
            }
        }
        return doLogout;
    }

    updateDateGridColumnsToMapSource(self) {
        var datagrid = getGridInstance(this.ncListGridContainer);
        var columnCount = datagrid.columnCount();
        var dateFields = [];

        for (var i = 0; i < columnCount; i++) {
            var column = datagrid.columnOption(i);
            if (column.dataType && (column.dataType == 'datetime' || column.dataType == 'date')) {
                dateFields.push(column.dataField);
            }
        }

        for (var j = 0; j < self.ncListGridData.length; j++) {
            for (var k = 0; k < dateFields.length; k++) {
                if (self.ncListGridData[j][dateFields[k]]) {
                    self.ncListGridData[j][dateFields[k]] = new Date(self.ncListGridData[j][dateFields[k]]);
                }
            }
        }
    }

    openMassCommentReass() {
        this.domain.findFormLoaded.massReassComm = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            let selectRows = gridGetSelectedRowsDataAll(this.ncListGridContainer);
            selectRows = this.arrayUnique(selectRows);
            if (selectRows.length > 0) {
                let selectedRowData = [];
                this.paramsForRecLock = {
                    "recordLokingList": [],
                    "operationType":    "LOCK"
                };
                let recListForLockingRecord = [];
                for (let i = 0;i < selectRows.length;i++) {
                    let rec = {
                        "ncNumber":     selectRows[i].ncNumber,
                        "ncsn":         selectRows[i].ncsn,
                        "ncStatus":     selectRows[i].ncStatus,
                        "businessUnit": selectRows[i].businessUnit,
                        "ncWhoResp":    selectRows[i].ncWhoResp
                    };
                    let rec2 = {
                        "lockSN":       selectRows[i].ncsn,
                        "moduleCode":   "NC",
                        "businessUnit": selectRows[i].businessUnit,
                        "loginId":      this.userData.loginId
                    };
                    selectedRowData.push(rec);
                    recListForLockingRecord.push(rec2);
                }
                this.paramsForRecLock.recordLokingList = recListForLockingRecord;
                this.dataService.massLockRecords(this.paramsForRecLock);
                openMassReassCommForNcCa(this, "NC", selectedRowData);
            }
        }, 0);
    }

    arrayUnique (arr) {
        return arr.filter(function(item, index) {
            return arr.indexOf(item) >= index;
        });
    }

    cancelMassReassComm() {
        this.paramsForRecLock.operationType = "UNLOCK";
        this.dataService.massLockRecords(this.paramsForRecLock);
    }

    isLineItemUpdate() {
        if (this.domain.lineItemUpdated) {
            return true;
        } else {
            return false;
        }
    }

    // massReassCommSuccessNc(updatedRecords) {
    //     // let selectRows = gridGetSelectedRowsDataAll(this.ncListGridContainer);
    //     // for (let i = 0; i < selectRows.length;i++) {
    //     //     let recordList = updatedRecords.filter(row => row.ncsn == selectRows[i].ncsn);
    //     //     selectRows[i].ncWhoResp = recordList[0].ncWhoResp;
    //     // }
    //     this.warningMessage = this.vari[0].MASS_UPDATE_SUCCESSFULLY_COMPLETED_PLEASE_PERFORM_QUERY_AGAIN_TO_SEE_UPDATED_RECORDS;
    //     angular.element("#warningMessNcList").modal("show");
    // }

    getNcTypeKeyList() {
        this.ncListService.getNcTypeList()
            .then(data => {
                $log.info('Received: ', data);
                if (data.message) {
                    this.$state.go('error', { "data": data.message });
                } else {
                    this.ncTypeKeyList = [];
                    let typesProcessed = 0;
                    data.ncTypeList.forEach(code => {
                        typesProcessed++;
                        this.ncTypeKeyList[code.typeCode] = code;
                        if (typesProcessed == data.ncTypeList.length && this.domain.allSelectedListRows && this.domain.allSelectedListRows.length > 0) {
                            this.setPhysAcctButtons(this.domain.allSelectedListRows);
                        }
                    });
                }
            });
    }

    openLocationForm() {
        this.domain.findFormLoaded.location = true;
        angular.element('#physicalAccountablilityConfirmation').modal('hide');
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            this.locationFormFrom = "iden";
            let findFormParams = {};
            findFormParams.moduleType = "NC";
            angular.element('#locationQuery').modal('show');
            openLocationFindForm(this, findFormParams);
        }, 0);
    }

    locationFindFormGridClickOK(selectedRow) {
        angular.element('#locationQuery').modal('hide');
        this.physAcctObj.locationCode = selectedRow[0].locateCode;
        angular.element('#physicalAccountablilityConfirmation').modal('show');
    }

    locationFindFormClickCancel() {
        angular.element('#locationQuery').modal('hide');
        angular.element('#physicalAccountablilityConfirmation').modal('show');
    }

    openLoginIdFindForm() {
        this.domain.findFormLoaded.loginId = true;
        angular.element('#physicalAccountablilityConfirmation').modal('hide');
        setTimeout(() => {
            angular.element('#loginIdQuery').modal('show');
            openLoginIdFindForm(this);
        }, 0);
    }

    loginIdFindFormGridClickOK(rows) {
        angular.element('#loginIdQuery').modal('hide');
        this.physAcctObj.loginId = rows[0].loginId;
        this.verifyLogin();
    }

    loginIdFindFormGridClickCancel() {
        angular.element('#loginIdQuery').modal('hide');
        angular.element('#physicalAccountablilityConfirmation').modal('show');
    }

    verifyLogin() {
        if (this.physAcctObj.loginId != "" && this.physAcctObj.loginId != undefined && this.physAcctObj.loginId != this.userData.loginId) {
            angular.element('#physicalAccountablilityConfirmation').modal('hide');
            angular.element('#changeApprovalModel').modal('show');
        } else {
            angular.element('#physicalAccountablilityConfirmation').modal('show');
        }
    }

    changeAppr() {
        if ( !this.physAcctObj.loginId && !this.ApprPassword ) {
            this.warningMessage = "Please enter a valid login and Password combination before continuing.";
            angular.element( '#warningMessNcList' ).modal( 'show' );
        } else {
            let params = {
                "loginid":            this.physAcctObj.loginId,
                "passwd":             this.ApprPassword,
                "businessUnit":       this.userData.businessUnit,
                "responsibleForAppr": this.physAcctObj.loginId,
                "userChanged":        true,
            };
            this.validateApprovedGrp = this.ncListService.validateApprovedGrp( params )
                .then( data => {
                    $log.info( 'Received: ', data );
                    if ( data.message ) {
                        angular.element( '#changeApprovalModel' ).modal( 'hide' );
                        this.warningMessage = data.message;
                        angular.element( '#warningMessNcList' ).modal( 'show' );
                        this.apprModelClear();
                    } else {
                        if ( data.isValid == true ) {
                            angular.element( '#changeApprovalModel' ).modal( 'hide' );
                            angular.element('#physicalAccountablilityConfirmation').modal('show');
                        } else {
                            this.apprModelClear();
                            angular.element( '#changeApprovalModel' ).modal( 'show' );
                        }
                    }
                } );
        }
    }

    apprModelClear() {
        this.physAcctObj.loginId = "";
        this.ApprPassword = "";
    }

    apprModelCancel() {
        this.physAcctObj.loginId = "";
        angular.element('#changeApprovalModel').modal('hide');
        angular.element('#physicalAccountablilityConfirmation').modal('show');
    }

    formatRows(e) {
        $log.info("formatRows", e);
        if (e.rowType == 'data') {
            for (let i = 0; i < this.formattingConditions.length; i++) {
                let cf = this.formattingConditions[i];
                if ( cf.enabled == 'T') {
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

    nextEscDateProcess(lval, compare, rarr) {
        let res = false;
        for (let i = 0; i < rarr.length; i++) {
            let val = rarr[i];
            this.currentDate = new Date();
            this.currentDate.setHours(0, 0, 0, 0);
            let currentDate = moment(this.dateToFrmtDate(this.currentDate));
            let expirationDate = moment(this.dateToFrmtDate(lval)).toDate();
            let updatedDate = currentDate.add(val, 'days').toDate();
            switch (compare) {
                case "EQUALS2":
                    if (currentDate.add(val, 'days').isSame(expirationDate, 'day')) {
                        return true;
                    }
                    break;
                case "NOTEQ2":
                    if (!currentDate.add(val, 'days').isSame(expirationDate, 'day')) {
                        return true;
                    }
                    break;
                case "GTEQ2":
                    if (updatedDate <= expirationDate) {
                        return true;
                    }
                    break;
                case "LTEQ2":
                    if (updatedDate >= expirationDate ) {
                        return true;
                    }
                    break;
                default:
                    break;
            }
        }
        return res;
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

    processFormatCriteria(crit, data) {
        $log.info("processFormatCriteria: ", crit, data);
        let arr = crit.criteriaValue;
        if (this.isNullOrUndefined(arr)) {
            return false;
        }
        switch (crit.columnValue) {
            case "ncNextEscDate":
                if (data.nextEscDate) {
                    for (let i = 0; i < arr.length; i++) {
                        let val = arr[i];
                        if (data.nextEscDate) {
                            data.nextEscDate = this.dateToFrmtDate(data.nextEscDate);
                            return this.nextEscDateProcess(data.nextEscDate, crit.operationValue, arr);
                        }
                    }
                } else {
                    return false;
                }
                break;
            case "ncPriority":
                if (data.ncDocumentPriority) {
                    return this.numberProcess(data.ncDocumentPriority, crit.operationValue, arr);
                } else {
                    return false;
                }
            case "ncStatus":
                if (data.ncStatus) {
                    let obj = arr.find(function (o) {
                        return o == data.ncStatus;
                    });
                    switch (crit.operationValue) {
                        case "INLIST6":
                            if (obj) {
                                return true;
                            } else {
                                return false;
                            }
                        case "NOTINLIST6":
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
            default:
                return false;
        }
    }

    setPivotGridConfig() {
        let columns = this.buildAdditionalGridColumns();
        this.pivotGridConfig = updatePivotGridConfig(this.ncListGridData, this.pivotGridContainer, this, this.gridConfigList, this.pivotGridGenericName, columns);
        this.pivotGridConfig.stateStoring = initGridStateStoring(this, this.pivotGridContainer, this.pivotGridGenericName);
        this.pivotGridConfig.pivotgridcontainer = this.pivotGridContainer;
        this.pivotGridConfig.stategenericname = this.pivotGridGenericName;
    }

    buildAdditionalGridColumns() {
        let dataGrid = getGridInstance(this.ncListGridContainer);
        let columns = this.ncListService.getListGridColumns(this.vari[0], this.$scope, this.$compile);

        let additionalColumns = this.getAdditionalGridColumns(dataGrid, this.ncListGridData, columns, []);
        additionalColumns = additionalColumns && additionalColumns.length > 0 ? additionalColumns : columns;
        return additionalColumns;
    }
}

export default NcListController;
