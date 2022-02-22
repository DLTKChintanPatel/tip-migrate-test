// LINT_TAG ADD71062C5B77F68CF30421D4495236C7F11EE78D9DCDA92078B76424214DF72
'use strict';
import $log from 'hlog';
import dmProcessController from '../dmProcess.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig, gridGetSelectedRowsDataAll, getAllSortOptions } from '../../../grid/grid.controller';

class dmListController extends dmProcessController {
    constructor(dmListService, dataService, $state, dmprocessdomain, $stateParams, $q, $scope, $compile, $location, $timeout, messageDialogBoxService, $http, notificationService) {
        super('dmList', dmListService, dataService, $state, dmprocessdomain, $stateParams, $q, $scope, $compile, $location, $timeout, messageDialogBoxService, $http, notificationService);
        this.dmListGridContainer = 'dmListGridContainer';
        this.dmListGenericName = this.enums.DOCUMENT_MANAGMENT_LIST_GENERIC_NAME;
        this.dmListService = dmListService;
        this.domain = dmprocessdomain;
        this.qyeryButton = false;
        this.disObsoleteBtn(true);
        this.scope = $scope;
        this.pivotGridContainer = this.enums.DM_LIST_PIVOT_CONTAINER;
        this.pivotGridGenericName = this.enums.DM_LIST_PIVOT_GENERIC_NAME;
        this.domain.findFormLoaded = {};
        this.loadPivotGrid = true;
        this.domain.sName = $state.current.name;
        if ($stateParams.data) {
            this.passedQuery = $stateParams.data.params;
            $log.info("passedQuery: ", this.passedQuery);
        }
        this.autoload = (this.domain.dmResults.length > 0 || this.passedQuery) ? false : true;
        this.mapSource = null;
        this.queryArg = {
            "queryType":    'DM',
            "accessName":   '',
            "useDefault":   true,
            "loadFunction": this.loadDmListGrid,
            "autoLoad":     this.autoload,
            "ctx":          this
        };

        this.firstLoad = true;

        this.dmListGridData = this.domain.dmResults;
        this.createMapSource();
        let self = this;
        if (this.vari) {
            this.dmListGridConfig = this.listGetGridConfig(this);
        } else {
            $scope.$on('LANGUAGE_READY', function () {
                self.vari = self.dataService.returnLanguage();
                self.dmListGridConfig = self.listGetGridConfig(self);
            });
        }

        this.timeout(() => {
            this.setPivotGridConfig();
        }, 100);

        $scope.$on('SEND_QB_PREP', function () {
            $log.info("Broadcast for prep_querybuilder");
            $scope.$broadcast("PREP_QUERYBUILDER", self.queryArg);
        });

        $scope.$on('SELECTED_ROW_CHANGED', function () {
            self.changeSelectedRow();
        });

        $scope.$on('tip:logout', () => {
            $log.info("dmList tip:logout");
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

        //if redirected from a ca-link
        let url = new URL(window.location.href);
        if (url && url.searchParams && url.searchParams.get("dmsn")) {
            let dmNumber = url.searchParams.get("dmsn");
            if (dmNumber) {
                let conditions = {
                    "relation":   "AND",
                    "conditions": [
                        { "columnValue": 402, "operationValue": "51", "criteriaValue": [ dmNumber ] }
                    ]
                };

                let params = {
                    "queryType":  "DM",
                    "conditions": JSON.stringify(conditions)
                };

                this.loadDmListGrid(params);
            }
        } else if (this.passedQuery) {
            this.loadDmListGrid(this.passedQuery);
            this.passedQuery = null;
        }
    }

    createMapSource() {
        this.mapSource = new DevExpress.data.DataSource({
            "store":    this.dmListGridData,
            "paginate": false
        });
        this.domain.currentGridResults = this.mapSource.store()._array.slice();
        this.sortOptions = null;
        this.filter = null;
    }

    listGetGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.dmListService.getListGridColumns(this.vari[0], this.$scope, this.$compile);
        self.baseColumnCount = gridConfig.columns.length;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'row'
        };

        gridConfig.scrolling = {
            "mode": 'virtual'
        };
        gridConfig.paging = {
            "enabled":  false,
            "pageSize": 5
        };
        gridConfig.scrolling.columnRenderingMode = 'virtual';
        gridConfig.height = 500;
        gridConfig.bindingOptions = {
            'dataSource':            'vm.results',
            'editing.allowUpdating': false,
            'editing.allowDeleting': 'vm.gridcanedit',
            'editing.allowAdding':   'vm.gridcanedit',
        };
        gridConfig.selection = {
            "mode": 'single'
        };
        gridConfig.columnAutoWidth = true;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info(`onContentReady start: ${new Date().getTime() - this.domain.startMs}`);
            e.component.beginUpdate();
            $log.info('onContentReady', e);
            superOnContentReady(e, true);

            if (this.domain.dmResults.length > 0) {
                if (self.firstLoad) {
                    self.firstLoad = false;

                    if (!angular.equals(self.domain.gridSettings, {})) {
                        self.domain.gridSettings.selectedRowKeys = [];
                        e.component.state(self.domain.gridSettings);
                    }

                    let selectedKeys = e.component.getSelectedRowKeys();
                    if (selectedKeys.length == 0 && self.domain.selectedListRow == null) {
                        self.domain.setSelectedListRow(self.domain.currentGridResults[0]);
                    }
                    self.domain.currentDmRecordIndex = self.domain.currentGridResults.indexOf(self.domain.selectedListRow);
                    if (self.domain.currentDmRecordIndex >= 0) {
                        self.changeSelectedRow();
                        self.listGridSelect(self.domain.selectedListRow, false, true);
                        self.domain.obsoleteDis = (self.domain.selectedListRow.dmStatus == 'OBS' ? true : false || self.domain.selectedListRow.dmStatus == 'VD' ? true : false);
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

                if (self.repaintGrid) { // grid isn't always loading showing all data
                    self.repaintGrid = false;
                    e.component.repaint();
                }
            }
            self.domain.gridSettings = e.component.state();
            e.component.endUpdate();
            $log.info(`onContentReady end: ${new Date().getTime() - this.domain.startMs}`);
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            // self.domain.clear();
        };
        gridConfig.onRowClick = (e) => {
            $log.info(`onRowClick start: ${new Date().getTime() - this.domain.startMs}`);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                // standard gridDoubleClick doesn't work, as we need both single & double click.
                // the only difference is whether or not we navigate to the new page
                if (this.clickTimer && this.lastRowCLickedId === e.rowIndex) {
                    clearTimeout(this.clickTimer);
                    this.clickTimer = null;
                    this.lastRowCLickedId = e.rowIndex;
                    // console.log('double');
                    self.listGridSelect(e.key, true);
                    //self.scope.$emit("DM_Record_Selected", e.data, true);
                } else {
                    this.clickTimer = setTimeout(function () {
                        // console.log('single');
                        self.listGridSelect(e.key, false);
                        //self.scope.$emit("DM_Record_Selected", e.data, false);
                    }, 350);
                }
                self.domain.obsoleteDis = (e.data.dmStatus == 'OBS' ? true : false || e.data.dmStatus == 'VD' ? true : false);
                this.lastRowCLickedId = e.rowIndex;
                $log.info(`onRowClick end: ${new Date().getTime() - this.domain.startMs}`);
            }
        };
        gridConfig.onRowRemoving = (e) => {
            $log.info('onRowRemoving', e);
        };
        gridConfig.onInitNewRow = (e) => {
            $log.info('onInitNewRow', e);
        };
        // gridConfig.stateStoring = self.ourInitGridStateStoring(self.dmListGridContainer, self.dmListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            $log.info(`onToolbarPreparing start: ${new Date().getTime() - this.domain.startMs}`);
            e.component.beginUpdate();
            getToolBarConfig(e, self, self.dmListGridContainer, self.dmListGenericName, self.gridConfigList, self.vari[0], self.qyeryButton);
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
            activatePivotGrid(e, self.vari[0], self.domain.findFormLoaded, 'dmListPivot');
            e.component.endUpdate();
            $log.info(`onToolbarPreparing end: ${new Date().getTime() - this.domain.startMs}`);
        };
        return gridConfig;
    }

    clearGridSelection() {
        this.domain.currentDmRecordIndex = -1;
        this.domain.selectedListRow = null;
        let dataGrid = getGridInstance(this.dmListGridContainer);
        if (dataGrid) {
            let selectedKeys = dataGrid.getSelectedRowKeys();
            dataGrid.deselectRows(selectedKeys);
        }
    }

    setRecordAfterSortOrFilterChanged() {
        this.domain.currentDmRecordIndex = this.domain.currentGridResults.indexOf(this.domain.selectedListRow);
        if (this.domain.currentDmRecordIndex == -1) {
            if (this.domain.currentGridResults.length > 0) {
                this.domain.currentDmRecordIndex = 0;
                this.domain.selectedListRow = this.domain.currentGridResults[0];
            } else {
                this.clearGridSelection();
            }
        }
        this.changeSelectedRow();
        this.listGridSelect(this.domain.selectedListRow, false, true);
    }

    refreshData () {
        if ( this.domain.lastQuery ) {
            this.queryArg.autoLoad = false;
            var params = this.domain.lastQuery;
            this.loadDmListGrid( params );
        }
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

    loadDmListGrid(params, qsource) {
        if (qsource == 'QF') {
            this.domain.qfQuery = angular.copy(params);
        }
        this.domain.lastQuery = params;
        var self = this;
        params.supplierSiteCodeMap = this.userData.supplierSiteCodeMap;
        //params = {}; //TODO - Remove
        if (params) {
            $log.info(`queryDmDocument start: ${new Date().getTime() - this.domain.startMs}`);
            this.dmListGridData = this.dataService.queryDmDocument(params)
                .then(data => {
                    $log.info(`queryDmDocument received: ${new Date().getTime() - this.domain.startMs}`);
                    $log.info('loadDmListGrid Received: ', data);
                    getGridInstance(this.dmListGridContainer).beginUpdate();
                    this.pivotGridConfig = {};
                    this.loadPivotGrid = false;
                    if (data.data.message && data.data.messageType != "INFO") {
                        this.messageDialogBoxService.show(data.data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        if (data.data.message) {
                            self.messageDialogBoxService.show(data.data.message, self.enums.MESSAGE_DIALOG_BOX.OK);
                        }
                        self.dmListGridData = data.data.resultList ? data.data.resultList : [];
                        self.domain.gridSettings = {};
                        self.clearGridSelection();
                        self.createMapSource();
                        self.domain.dmResults = data.data.resultList;
                        self.firstLoad = true;
                        self.repaintGrid = true;
                        if (data.data.resultList && data.data.resultList.length == 1) {
                            //this.listGridSelect(data.data.resultList[0]);
                        }
                        this.timeout(() => {
                            this.loadPivotGrid = true;
                            this.setPivotGridConfig();
                        }, 100);
                    }
                    getGridInstance(this.dmListGridContainer).endUpdate();
                    $log.info('RESULTS: ', data);
                });
        }
    }

    setPivotGridConfig() {
        let columns = this.buildAdditionalGridColumns();
        this.pivotGridConfig = updatePivotGridConfig(this.dmListGridData, this.pivotGridContainer, this, this.gridConfigList, this.pivotGridGenericName, columns);
        this.pivotGridConfig.stateStoring = initGridStateStoring(this, this.pivotGridContainer, this.pivotGridGenericName);
        this.pivotGridConfig.pivotgridcontainer = this.pivotGridContainer;
        this.pivotGridConfig.stategenericname = this.pivotGridGenericName;
    }

    buildAdditionalGridColumns() {
        let dataGrid = getGridInstance(this.dmListGridContainer);
        let columns = this.dmListService.getListGridColumns(this.vari[0], this.$scope, this.$compile);

        let additionalColumns = this.getAdditionalGridColumns(dataGrid, this.dmListGridData, columns, []);
        additionalColumns = additionalColumns && additionalColumns.length > 0 ? additionalColumns : columns;
        return additionalColumns;
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.dmListGridContainer);
        dataGrid.selectRows(this.domain.selectedListRow, false).then(() => {
            this.timeout(()=> {
                this.scrollToSelectedListRow(dataGrid, this.domain.currentDmRecordIndex);
            }, 300);
        });
    }

    cleanup(eventType, event) {
        $log.info("cleanup eventType =" + eventType);
        var doLogout = true;
        switch (eventType) {
            case "messageHandler":
                super.cleanup();
                doLogout = false;
                break;
            case "stateChange":
                if (event) {
                    //Need to show warning when user wants to navigate to different screen without creating a DM - unless no dmsn then bypass because its either creating or just naving tabs
                    if (!this.domain.isFromUIConfiguration && !this.domain.saveDataDisable && this.domain.dmData.dmRecord && this.domain.dmData.dmRecord.dmsn) {
                        this.goingToStateWithoutSaving = super.getGoingToState();
                        event.preventDefault();
                        doLogout = false;
                        let warningMessage = this.vari[0].WARN_ON_NAVIGATION;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                            .then(response => {
                                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                    if (this.goingToStateWithoutSaving) {
                                        this.domain.saveDataDisable = true;
                                        this.domain.resetDmData();
                                        this.$state.go(this.goingToStateWithoutSaving, {});
                                    }
                                }
                            });
                        break;
                    }
                }
                super.cleanup();
                $log.info("goingtostate=", super.getGoingToState());
                if (!super.getGoingToState().includes("dmprocess")) {
                    this.unlockDocument();
                }
                doLogout = false;
                break;
            case "unloadHandler": {
                super.cleanup("unloadHandler");
                break;
            }
            case "tip:logout":
                super.cleanup();
                this.unlockDocument(true);
                doLogout = false;
                break;
        }
        return doLogout;
    }
}

export default dmListController;
