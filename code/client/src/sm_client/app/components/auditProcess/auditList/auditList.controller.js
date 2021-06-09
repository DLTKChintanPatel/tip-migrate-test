// LINT_TAG FCF6BEAE12F83C3128B20CA9E540A0F546F6B8A945AA86090128F13E4B521E77
'use strict';
import $log from 'hlog';
import AuditProcessController from '../auditProcess.controller';
import GridController, { gridDoubleClick } from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig } from '../../grid/grid.controller';
import PivotGridController from '../../pivotGrid/pivotGrid.controller';
import { bindChart } from '../../pivotGrid/pivotGrid.controller';

class AuditListController extends AuditProcessController {
    constructor(auditListService, dataService, $state, auditprocessdomain, $stateParams, $q, $scope, $compile, $timeout, messageDialogBoxService, notificationService) {
        super('auditList', dataService, auditprocessdomain, auditListService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService, notificationService);

        this.gridContainer = this.enums.AUDIT_LIST_GRID_CONTAINER;
        this.auditListGenericName = this.enums.AUDIT_LIST_GRID_GENERIC_NAME;
        this.gridInstance = null;
        this.gridConfig = null;
        this.pivotGridConfig = null;
        this.auditListService = auditListService;
        this.fromState = $stateParams.fromState;
        if ($stateParams.data) {
            this.passedQuery = $stateParams.data.params;
            $log.info("passedQuery: ", this.passedQuery);
        }
        this.internalUser = (this.userData.restrictSupplier == null ? true : false);
        this.qyeryButton = false;
        var self = this;
        this.parentScope = $scope.$parent.$parent.vm;
        this.parent = AuditProcessController;
        this.auditListGridData = [];
        this.firstLoad = true;
        this.$scope = $scope;
        this.$compile = $compile;

        let loadAmPWAdmin = self.setPwadmin(self);
        Promise.all([ loadAmPWAdmin ]).then(() => {
            if (self.vari) {
                self.activate(self);
            } else {
                $scope.$on('LANGUAGE_READY', function (event, arg) {
                    self.vari = self.dataService.returnLanguage();
                    self.activate(self);
                });
            }
        });

        this.internalUser = (this.userData.restrictSupplier == null ? true : false);

        this.autoload = (this.domain.getAuditList().length > 0 || this.passedQuery) ? false : true;
        this.queryArg = {
            "queryType":    'AM',
            "accessName":   '',
            "useDefault":   true,
            "loadFunction": this.loadAuditList,
            "autoLoad":     this.autoload,
            "ctx":          this
        };

        if (this.passedQuery) {
            this.mapSource = null;
            this.loadAuditList(this.passedQuery);
            this.passedQuery = null;
        } else if (this.domain.getAuditList().length > 0) {
            this.auditListGridData = this.domain.getAuditList();
            this.mapSource = new DevExpress.data.DataSource({
                "store":    this.auditListGridData,
                "paginate": false
            });
            setTimeout(() => {
                //add data segments in the grid columns
                var columns = self.buildAdditionalGridColumns(self);
                self.pivotGridConfig = updatePivotGridConfig(self.auditListGridData, 'amListPivot', self, self.gridConfigList, 'amListPivotGeneric', columns);
                self.pivotGridConfig.stateStoring = initGridStateStoring(self, 'amListPivot', 'amListPivotGeneric');
                self.pivotGridConfig.pivotgridcontainer = "amListPivot";
                self.pivotGridConfig.stategenericname = 'amListPivotGeneric';
            }, 0);
        } else {
            this.refreshData();
        }
        $scope.$on('tip:logout', (event) => {
            $log.info("auditList tip:logout");
            this.removeOrAddListeners(false);
            var doLogout = this.cleanup("tip:logout");
            if ( angular.isUndefined(doLogout) ) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });

        $scope.$on('SEND_QB_PREP', function(event, arg) {
            $log.info("Broadcast for prep_querybuilder");
            $scope.$broadcast("PREP_QUERYBUILDER", self.queryArg);
        });

        $scope.$on('AM_RECORD_CHANGED', function(event, arg) {
            self.changeSelectedRow();
        });
        $scope.$on('AM_RELOAD', function(event, arg) {
            self.reloadGridData();
        });

        this.domain.isAuditReadOnly = true;
        if (this.userData.menuAccessMap.AMfrmAMAudit384) {
            if (this.userData.menuAccessMap.AMfrmAMAudit384.accessType == "E") {
                this.domain.isAuditReadOnly = false;
            }
        }
    }

    initDragging($gridElement, self) {
        $(".dx-treeview-node-container").find('.dx-treeview-node').draggable({
            "cursor": "move",
            "helper": 'clone',
            "scroll": true,
            "start":  function(event, ui) {
                var $originalRow = $(this),
                    $clonedRow = ui.helper;
                var $originalRowCells = $originalRow.children(),
                    $clonedRowCells = $clonedRow.children();
                for (var i = 0; i < $originalRowCells.length; i++) {
                    $($clonedRowCells.get(i)).width($($originalRowCells.get(i)).width());
                }
                $clonedRow
                    .width($originalRow.width())
                    .addClass('drag-helper');
            }
        });

        $(".dx-treeview-node-container").find('.dx-treeview-node').droppable({
            "hoverClass": 'column-chooser-drop-hover',
            "drop":       function(event, ui) {
                let columnChooserView = getGridInstance(self.gridContainer).getView("columnChooserView");
                let visibleColumns = columnChooserView.getColumns();
                let draggingRowKey = self.getColumnIndex(visibleColumns, ui.draggable.data("itemId"));
                let targetRowKey = self.getColumnIndex(visibleColumns, $(event.target).data("itemId"));

                let draggingIndex = null;
                let targetIndex = null;
                let dragginColumn = getGridInstance(self.gridContainer).columnOption(ui.draggable.data("itemId"));
                let targetColumn = getGridInstance(self.gridContainer).columnOption($(event.target).data("itemId"));

                draggingIndex = draggingRowKey;
                targetIndex = targetRowKey;
                var draggingDirection = (targetColumn.visibleIndex < dragginColumn.visibleIndex) ? 1 : -1;
                var moveTo = angular.copy(visibleColumns[targetColumn.visibleIndex]);
                for (var dataIndex = 0; dataIndex < visibleColumns.length; dataIndex++) {
                    if ((visibleColumns[dataIndex].visibleIndex > Math.min(targetColumn.visibleIndex, dragginColumn.visibleIndex)) && (visibleColumns[dataIndex].visibleIndex < Math.max(targetColumn.visibleIndex, dragginColumn.visibleIndex))) {
                        let updatedIndex = visibleColumns[dataIndex].visibleIndex + draggingDirection;
                        getGridInstance(self.gridContainer).columnOption(visibleColumns[dataIndex].dataField, "visibleIndex", updatedIndex);
                    }
                }
                getGridInstance(self.gridContainer).columnOption(visibleColumns[targetIndex].dataField, "visibleIndex", visibleColumns[targetIndex].visibleIndex + draggingDirection);
                getGridInstance(self.gridContainer).columnOption(visibleColumns[draggingIndex].dataField, "visibleIndex", moveTo.visibleIndex);

                getGridInstance(self.gridContainer).refresh();
                getGridInstance(self.gridContainer).repaint();
                columnChooserView._updateList(true);
            }
        });
    }

    navigateBasedOnStatus(rowData) {
        console.log("rowdata", rowData);
        this.domain.setSelectedListRow(rowData);
        var status = rowData.auditStatus.toLowerCase();
        switch (status) {
            case 'w':
                this.navigateToIdentificationTab(rowData);
                break;
            case 's':
                this.navigateToIdentificationTab(rowData);
                break;
            case 'c':
                this.navigateToIdentificationTab(rowData);
                break;
            default:
                $log.error("navigateBasedOnStatus: Navigation didn't occur since the status of the audit has no associated business rules for navigation");
                break;
        }
    }
    navigateToIdentificationTab(rowData) {
        var params = { "auditDTO": rowData, "fromState": this.fromState };
        $log.info('navigateToAuditIdentification', params);
        //self.domain.setAuditIdetificationParams(rowData);
        this.setHeaderInfo(rowData, this.parentScope);
        this.navigateToIdentification(params);
        this.domain.isFromUIConfiguration = false;
        //this.$state.go('app.auditprocess.auditidentification', params);
    }

    activate(self) {
        super.activate();
        this.gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component

        this.gridConfig.columns = this.auditListService.getAuditListGridColumns(self.vari[0], this.$scope, this.$compile);
        // this.gridConfig['columnResizingMode'] = 'widget';
        if (!self.domain.getAmPwadmin() || self.domain.getAmPwadmin().alwProcessGridExport == 'F') {
            self.gridConfig.export = {
                "enabled":                 false,
                "allowExportSelectedData": false
            };
        }

        this.gridConfig.columnAutoWidth = true;
        this.gridConfig.wordWrapEnabled = true;
        this.gridConfig.paging = {
            "enabled":  false,
            "pageSize": 16
        };
        this.gridConfig.height = 500;
        this.gridConfig.scrolling = {
            "mode": 'standard'
        };
        let superOnRowScroll = this.gridConfig.onRowScroll;
        this.gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            superOnRowScroll(e);
        };
        this.gridConfig.onRowClick = (e) => {
            $log.info('onRowClick');

            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
            self.domain.currentAuditRecordIndex = self.domain.currentGridResults.indexOf(e.data);
            self.domain.setSelectedListRow(self.domain.currentGridResults[self.domain.currentAuditRecordIndex]);
            self.domain.setAuditIdentificationParams(self.domain.currentGridResults[self.domain.currentAuditRecordIndex]);
            this.setHeaderInfo(e.data, this.parentScope);
            if (gridDoubleClick(e)) {
                this.navigateBasedOnStatus(e.data, this.fromState);
            }
            }
        };
        /*this.gridConfig['onInitialized'] = (e) =>{
            if(self.domain.getAuditListState() != ""){
                e.component.state(self.domain.getAuditListState());
            }
        }*/
        let superOnContentReady = this.gridConfig.onContentReady;
        this.gridConfig.onContentReady = (e) => {
            superOnContentReady(e, true);

            $log.info('onContentReady');
            var dataGrid = getGridInstance(this.gridContainer);
            //  let filter =  dataGrid.getCombinedFilter();
            //   $log.info('filter', filter);
            //   filter = ['auditStatus', '<>', 'C'];
            //  dataGrid.dataSource.filter(['auditStatus', '<>', 'C']);

            let filter = dataGrid.getCombinedFilter();
            $log.info('filter', filter);
            let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;
            // if(filter){
            //     this.domain.setSelectedListRow(null);
            // }

            if (this.mapSource) {
                this.mapSource.filter(filter ? filter : null);
                this.mapSource.sort(sortOptions ? sortOptions : null);
                this.domain.setCurrentGridResults(this.mapSource.store()._array.slice());
            }

            var lastSelectedRow = this.domain.getSelectedListRow();
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0 && lastSelectedRow == null) {
                e.component.selectRowsByIndexes(0);
                if (e.component.getSelectedRowsData(0)[0]) {
                    self.domain.currentAuditRecordIndex = 0;
                    self.domain.setAuditIdentificationParams(e.component.getSelectedRowsData(0)[0]);
                    self.setHeaderInfo(e.component.getSelectedRowsData(0)[0], this.parentScope);
                    self.domain.setSelectedListRow(e.component.getSelectedRowsData(0)[0]);
                }
            } else if (lastSelectedRow) {
                e.component.selectRowsByIndexes(e.component.getRowIndexByKey(lastSelectedRow));
                self.setHeaderInfo(lastSelectedRow, this.parentScope);
                self.domain.currentAuditRecordIndex = self.domain.currentGridResults.indexOf(lastSelectedRow);
                self.domain.setSelectedListRow(self.domain.currentGridResults[self.domain.currentAuditRecordIndex]);
                self.domain.setAuditIdentificationParams(self.domain.currentGridResults[self.domain.currentAuditRecordIndex]);
            }
            let self_ = this;
            if (self_.mapSource && (filter || sortOptions)) {
                self_.mapSource.load()
                    .done(function (items) {
                        $log.info('My filtered datasource', items);
                        self_.domain.setCurrentGridResults(items);
                        if (!self_.firstLoad && self_.domain.currentAuditRecordIndex > -1) {
                            self_.domain.currentAuditRecordIndex = 0;
                            self_.setRecord((self_.domain.getCurrentGridResults()[self_.domain.currentAuditRecordIndex]), self_.parentScope);
                            self.changeSelectedRow();
                        } else {
                            self_.firstLoad = false;
                        }
                    });
            }
        };

        this.gridConfig.onKeyDown = (e) => {
            $log.info('onKeyDown', e.jQueryEvent.key);
            switch ( e.jQueryEvent.key ) {
                case "Enter":
                    e.handled = true;

                    break;
            }
        };
        this.gridConfig.selectedRowKeys = [ 1 ];
        /*this.gridConfig['onDisposing'] = (e) =>{
            self.domain.setAuditListState(e.component.state());
        }*/
        this.gridConfig.stateStoring = this.ourInitGridStateStoring(this.gridContainer, this.auditListGenericName);
        this.gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, this, this.gridContainer, this.auditListGenericName, this.gridConfigList, this.vari[0], this.qyeryButton);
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
            //Add pivot grid button
            //activatePivotGrid(e, this.vari[0], this.pivotGridConfig, this.auditListGridData);
            this.findFormLoaded = {};
            activatePivotGrid(e, this.vari[0], this.findFormLoaded, 'amListPivot');
        };

        // this.gridConfig['filter'] = ['auditStatus', '!=', 'C'];

        // var dataGrid = getGridInstance(this.gridContainer);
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

    loadAuditList(params, qsource) {
        if (qsource == 'QF') {
            this.domain.qfQuery = angular.copy(params);
        }
        this.domain.currentAuditRecordIndex = 0;
        this.domain.lastQuery = params;
        var self = this;
        if (params) {
            this.dataService.queryAuditList(params).then(result => {
                $log.info('loadAuditList Received: ', result);
                let data = result.data;
                if (data.message && data.messageType != "INFO") {
                    self.messageDialogBoxService.show(data.message, self.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.message) {
                        self.messageDialogBoxService.show(data.message, self.enums.MESSAGE_DIALOG_BOX.OK);
                    }
                    self.domain.clearAndInitiate();
                    self.domain.setQuery(params);
                    self.auditListGridData = data.auditResponseDTO;
                    var columns = self.buildAdditionalGridColumns(self);
                    self.pivotGridConfig = updatePivotGridConfig(self.auditListGridData, 'amListPivot', self, self.gridConfigList, 'amListPivotGeneric', columns);
                    self.pivotGridConfig.stateStoring = initGridStateStoring(self, 'amListPivot', 'amListPivotGeneric');
                    self.pivotGridConfig.pivotgridcontainer = "amListPivot";
                    self.pivotGridConfig.stategenericname = 'amListPivotGeneric';
                    self.mapSource = new DevExpress.data.DataSource({
                        "store":    self.auditListGridData,
                        "paginate": false
                    });
                    if (self.auditListGridData) {
                        self.domain.setAuditList(self.auditListGridData);
                        if (self.auditListGridData.length > 0) {
                            self.domain.setSelectedListRow(null);
                            self.domain.currentAuditRecordIndex = 0;
                            this.domain.setSelectedListRow(self.auditListGridData[0]);
                        } else {
                            self.clearHeaderInfo(self.parentScope);
                        }
                        if (self.auditListGridData.length == 1 && params.previewQuery != true) {
                            self.domain.currentAuditRecordIndex = 0;
                            let record = self.auditListGridData[0];
                            self.domain.setSelectedListRow(record);
                            this.navigateBasedOnStatus(record, self.fromState);
                        }
                    }
                    $log.info('RESULTS: ', self.auditListGridData);
                }
            });
        }
    }

    buildAdditionalGridColumns(self) {
        let dataGrid = getGridInstance(self.gridContainer);

        let addon;
        if (self.auditListGridData && self.auditListGridData[0] && self.auditListGridData[0].additionalFields) {
            addon = self.auditListGridData[0].additionalFields;
        }
        if (!addon) {
            addon = [];
        }

        let columns = self.auditListService.getAuditListGridColumns(this.vari[0], this.$scope, this.$compile);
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

    refreshData() {
        if ( this.domain.lastQuery ) {
            this.queryArg.autoLoad = false;
            this.loadAuditList(this.domain.lastQuery);
        }
    }

    reloadGridData() {
        this.auditListGridData = this.domain.getCurrentGridResults();
        this.changeSelectedRow();
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.gridContainer);
        dataGrid.selectRows(this.domain.selectedListRow, false);
    }

    // drilldownCompletedBy(index) {
    //     let datagrid = getGridInstance(this.gridContainer);
    //     let key = datagrid.getKeyByRowIndex(index);
    //     if (key) {
    //         datagrid.byKey(key).then(data => {
    //             this.viewInfoDrilldown(data.inspBy, this.vari[0].COMPLETED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
    //         });
    //     }
    // }

    // drilldownAssignedTo(index) {
    //     let datagrid = getGridInstance(this.gridContainer);
    //     let key = datagrid.getKeyByRowIndex(index);
    //     if (key) {
    //         datagrid.byKey(key).then(data => {
    //             this.viewInfoDrilldown(data.assignedTo, this.vari[0].ASSIGNED_TO, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
    //         });
    //     }
    // }

    // drilldownToBeAudited(index) {
    //     let datagrid = getGridInstance(this.gridContainer);
    //     let key = datagrid.getKeyByRowIndex(index);
    //     if (key) {
    //         datagrid.byKey(key).then(data => {
    //             this.viewInfoDrilldown(data.toBeAudited, this.vari[0].TO_BE_AUDITED, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
    //         });
    //     }
    // }

    // drilldownAuditPerformedBy(index) {
    //     let datagrid = getGridInstance(this.gridContainer);
    //     let key = datagrid.getKeyByRowIndex(index);
    //     if (key) {
    //         datagrid.byKey(key).then(data => {
    //             this.viewInfoDrilldown(data.auditPerformedBy, this.vari[0].AUDIT_PERFORMED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
    //         });
    //     }
    // }

    // drilldownApprovedBy(index) {
    //     let datagrid = getGridInstance(this.gridContainer);
    //     let key = datagrid.getKeyByRowIndex(index);
    //     if (key) {
    //         datagrid.byKey(key).then(data => {
    //             this.viewInfoDrilldown(data.whoApproved, this.vari[0].APPROVED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
    //         });
    //     }
    // }

    // drilldownRevisedBy(index) {
    //     let datagrid = getGridInstance(this.gridContainer);
    //     let key = datagrid.getKeyByRowIndex(index);
    //     if (key) {
    //         datagrid.byKey(key).then(data => {
    //             this.viewInfoDrilldown(data.whoModified, this.vari[0].REVISED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
    //         });
    //     }
    // }
}

export default AuditListController;
