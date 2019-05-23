// LINT_TAG 6E674B8C4FC781062F95FE79A42EBF2359F86BEC7E6B168CF822FF21C990E7E1
'use strict';
import $log from 'hlog';
import AuditProcessController from '../auditProcess.controller';
import GridController, { gridDoubleClick } from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig } from '../../grid/grid.controller';
import PivotGridController from '../../pivotGrid/pivotGrid.controller';
import { bindChart } from '../../pivotGrid/pivotGrid.controller';

class AuditListController extends AuditProcessController {
    constructor(auditListService, dataService, $state, auditprocessdomain, $stateParams, $q, $scope, $compile, $timeout, messageDialogBoxService) {
        super('auditList', dataService, auditprocessdomain, auditListService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);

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

        if (this.vari) {
            this.activate(self);
        } else {
            $scope.$on('LANGUAGE_READY', function (event, arg) {
                self.vari = self.dataService.returnLanguage();
                self.activate(self);
            });
        }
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

        if (this.domain.getAuditList().length > 0) {
            this.auditListGridData = this.domain.getAuditList();
            if (this.auditListGridData && this.auditListGridData.length > 0) {
                this.pivotGridConfig = updatePivotGridConfig(this.auditListGridData);
            }
            this.mapSource = new DevExpress.data.DataSource({
                "store":    this.auditListGridData,
                "paginate": false
            });
        } else if (this.passedQuery) {
            this.loadAuditList(this.passedQuery);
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
        this.gridConfig.columnAutoWidth = true;
        this.gridConfig.wordWrapEnabled = true;
        this.gridConfig.paging = {
            "pageSize": 10
        };
        this.gridConfig.height = 500;
        this.gridConfig.onRowClick = (e) => {
            $log.info('onRowClick');

            self.domain.currentAuditRecordIndex = self.domain.currentGridResults.indexOf(e.data);
            self.domain.setSelectedListRow(self.domain.currentAuditRecordIndex);
            if (gridDoubleClick(e)) {
                this.navigateBasedOnStatus(e.data, this.fromState);
            }
        };
        /*this.gridConfig['onInitialized'] = (e) =>{
            if(self.domain.getAuditListState() != ""){
                e.component.state(self.domain.getAuditListState());
            }
        }*/
        let superOnContentReady = this.gridConfig.onContentReady;
        this.gridConfig.onContentReady = (e) => {
            superOnContentReady(e);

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

            var lastSelectedRow = this.domain.getSelectedListRow();
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0 && lastSelectedRow == null) {
                e.component.selectRowsByIndexes(0);
                if (e.component.getSelectedRowsData(0)[0]) {
                    self.domain.setAuditIdentificationParams(e.component.getSelectedRowsData(0)[0]);
                    self.setHeaderInfo(e.component.getSelectedRowsData(0)[0], this.parentScope);
                    self.domain.setSelectedListRow(e.component.getSelectedRowsData(0)[0]);
                }
            } else if (lastSelectedRow) {
                e.component.selectRowsByIndexes(e.component.getRowIndexByKey(lastSelectedRow));
                self.setHeaderInfo(lastSelectedRow, this.parentScope);
            }

            if (this.mapSource) {
                this.mapSource.filter(filter ? filter : null);
                this.mapSource.sort(sortOptions ? sortOptions : null);
                this.domain.setCurrentGridResults(this.mapSource.store()._array);
            }

            let self_ = this;
            if (filter || sortOptions) {
                this.mapSource.load()
                    .done(function (items) {
                        $log.info('My filtered datasource', items);
                        self_.domain.setCurrentGridResults(items);
                        if (!self_.firstLoad) {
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
        this.gridConfig.stateStoring = initGridStateStoring(this, this.gridContainer, this.auditListGenericName);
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
            activatePivotGrid(e, this.vari[0], this.pivotGridConfig, this.auditListGridData);
        };

        // this.gridConfig['filter'] = ['auditStatus', '!=', 'C'];

        // var dataGrid = getGridInstance(this.gridContainer);
    }

    loadAuditList(params) {
        this.domain.currentAuditRecordIndex = 0;
        this.domain.lastQuery = params;
        var self = this;
        this.dataService.queryAuditList(params)
            .then(data => {
                $log.info('loadAuditList Received: ', data);
                if (data.data.message) {
                    self.$state.go('error', { "data": data.data.message });
                }
                self.domain.clearAndInitiate();
                self.domain.setQuery(params);
                self.auditListGridData = data.data.auditResponseDTO;
                self.buildAdditionalGridColumns(self);
                self.pivotGridConfig = updatePivotGridConfig(self.auditListGridData);
                self.mapSource = new DevExpress.data.DataSource({
                    "store":    self.auditListGridData,
                    "paginate": false
                });
                if (self.auditListGridData) {
                    self.domain.setAuditList(self.auditListGridData);
                    if (self.auditListGridData.length > 0) {
                        self.domain.setSelectedListRow(null);
                        self.domain.currentAuditRecordIndex = 0;
                    } else {
                        self.clearHeaderInfo(self.parentScope);
                    }
                    if (self.auditListGridData.length == 1) {
                        self.domain.currentAuditRecordIndex = 0;
                        let record = self.auditListGridData[0];
                        self.domain.setSelectedListRow(record);
                        this.navigateBasedOnStatus(record, self.fromState);
                    }
                }
                $log.info('RESULTS: ', self.auditListGridData);
            });
    }

    buildAdditionalGridColumns(self) {
        let dataGrid = getGridInstance(self.gridContainer);

        let addon;
        if (self.auditListGridData && self.auditListGridData[0] && self.auditListGridData[0].additionalFields) {
            addon = self.ncListGridData[0].additionalFields;
        }
        if (!addon) {
            addon = [];
        }
        let keepList = angular.copy(addon);
        let visCols = dataGrid.getVisibleColumns();
        $log.info("visCols: ", visCols);

        dataGrid.beginUpdate();
        // clear additional data columns not used in the current data set
        for (let i = visCols.length - 1; i >= 0; i--) {
            if (visCols[i].index < 0 || !visCols[i].dataField || !visCols[i].dataField.startsWith("additionalFields")) {
                continue;
            }
            let index = visCols[i].index;
            let dispName = "";
            if (visCols[i].name) {
                dispName = visCols[i].name.substring(3);
            }
            let idx = keepList.findIndex( item => item.displayName === dispName );
            if (idx < 0) {
                // not found, remove column
                dataGrid.deleteColumn(index);
                $log.info("delete: ", index);
            } else {
                // found, leave it and remove entry from keepList as it's been used.
                keepList.splice(idx, 1);
            }
        }
        // correctly connect or add columns as needed.
        for (let i = 0; i < addon.length; i++) {
            let name = "AD-" + addon[i].displayName;
            let field = "additionalFields[" + i + "].customValue";
            // existing field?
            let colopt = null;
            colopt = dataGrid.columnOption(name);
            if (colopt) {
                let index = colopt.index;
                dataGrid.columnOption(index, 'dataField', field);
                //dataGrid.columnOption(index, 'added.dataField', field);
                $log.info("connect columns: ", index, field);
            } else {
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
                dataGrid.addColumn(column);
                $log.info("addColumn: ", column);
            }
        }

        visCols = dataGrid.getVisibleColumns();
        $log.info("visCols after: ", visCols);
        dataGrid.endUpdate();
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
