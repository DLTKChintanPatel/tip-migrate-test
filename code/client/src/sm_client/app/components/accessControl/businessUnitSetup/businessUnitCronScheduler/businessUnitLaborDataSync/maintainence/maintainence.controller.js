// LINT_TAG A518BE3056F47232F9F8F4008D11623994912953CEDC416CA274972441A19AAD
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import businessUnitLaborDataSync from '../businessUnitLaborDataSync.controller';
import { openLoginIdFindForm } from '../../../../../common/loginIdFindForm/loginIdFindForm.controller';
import GridController from '../../../../../grid/grid.controller';
import { getGridInstance } from '../../../../../grid/grid.controller';

class maintainenceController extends businessUnitLaborDataSync {
    constructor(laborDataSyncMaintainenceService, dataService, $state, businessUnitLaborDataSyncDomain, businessUnitSetupDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('maintainence', dataService, businessUnitLaborDataSyncDomain, businessUnitSetupDomain, laborDataSyncMaintainenceService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = businessUnitLaborDataSyncDomain;
        this.laborDataSyncMaintainenceService = laborDataSyncMaintainenceService;
        this.userData = this.dataService.getUser().getUserData();
        this.interfaceServer = [];
        this.queryData = this.domain.agentData ? lodash.cloneDeep(this.domain.agentData) : {};
        this.gridLabel = [];
        this.totalCountList = {};
        this.allSelected = false;
        this.editedGridRows = [];
        this.getActiveRecords();
        let self = this;

        $scope.$on('SAVE_CONFIGURATION_INTERFACE_CHANGES', () => {
            self.messageDialogBoxService.show(self.vari[0].YOU_HAVE_EDITED_A_HOST_INTEGRATION_RECORD, self.enums.MESSAGE_DIALOG_BOX.YESNO)
                .then(response => {
                    if (response == self.enums.MESSAGE_DIALOG_BOX.YES) {
                        let promises = [];
                        for (let i = 0; i < self.agentGrids.length; i++) {
                            let dataGrid = getGridInstance(self.gridAgentMaintenanceContainer[self.agentGrids[i].grid]);
                            let promise = dataGrid.saveEditData();
                            promises.push(promise);
                        }
                        Promise.all(promises).then(data => {
                            self.saveAgentGridMaintenanceData(false, false);
                        });
                    }
                });
        });

        $scope.$on('CANCEL_CONFIGURATION_INTERFACE_CHANGES', () => {
            self.cancelAgentGridMaintenanceEdits();
        });
        this.agentStatFilter = [];
        this.agentStatSort = null;

        this.showPendingRecords = false;
        this.showSentRecords = false;
        this.showTimeoutsRecords = false;
        this.showErrorRecords = true;
        this.basicGridContainerName = this.enums.GRID_AGENT_MAINTENANCE_CONTAINER;
        this.getAgentGridComponents();
        this.initializeGridPaginatedDataSource();
        this.getAgentMaintenanceGridColumns(this.vari[0]);
        this.messageDialogBoxService = messageDialogBoxService;
    }

    getActiveRecords() {
        this.getServerInfo();
    }

    lookupAssignedTo() {
        openLoginIdFindForm(this, false);
        angular.element('#loginIdQuery').modal('show');
    }

    loginIdFindFormGridClickOK(rows) {
        angular.element('#loginIdQuery').modal('hide');
        this.queryData.loginId = rows[0].loginId;
    }

    getServerInfo() {
        this.dataService.getAgentServers().then(data => {
            if (data.data.agentServers) {
                this.interfaceServer = data.data.agentServers;
            } else {
                this.interfaceServer = [];
            }
            console.log(JSON.stringify(data.data.agentInfoList));
        });
    }

    getAgentMaintenanceGridColumns(lang) {
        if (!this.queryData) {
            return;
        }
        let params = {
            "agentType":    this.queryData.agentType,
            "businessUnit": this.queryData.businessUnit,
            "hostMrpType":  this.queryData.mrpType,
            "boundType":    this.getBoundType(),
        };
        let self = this;
        this.dataService.getAgentMaintenanceGridColumns(params).then(data => {
            let message = data.data.message;
            if (message) {
                this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (data.data.columns && data.data.columns.length > 0) {
                    let agentClasses = data.data.columns;
                    if (this.agentGrids.length == agentClasses.length) {
                        for (let i = 0; i < agentClasses.length; i++) {
                            agentClasses[i].forEach(column => {
                                let columnJson = {};
                                columnJson.dataField = column.columnName;
                                columnJson.dataType = column.dataType;
                                columnJson.allowEditing = column.isEditable ? true : false;
                                if (!column.isEditable) {
                                    columnJson.cssClass = 'readonly';
                                }
                                columnJson.headerFilter = {
                                    "dataSource": {
                                        "load": function () {
                                            let uniquePriorities = [ ...new Set(self.agentMaintenanceGrid[self.agentGrids[i].grid].map(row => row[column.columnName])) ];
                                            let result = [];
                                            uniquePriorities.forEach(uniquePriority => {
                                                let text = uniquePriority ? columnJson.dataType == "date" ? self.dateToFrmtDate(uniquePriority) : uniquePriority : "(Blanks)";
                                                let existIndex = result.findIndex(element => element.text === text);
                                                if (existIndex == -1) {
                                                    result.push({
                                                        "text":  text,
                                                        "value": (columnJson.dataType == "date" && text != "(Blanks)") ? new Date(uniquePriority) : uniquePriority
                                                    });
                                                }
                                            });
                                            return result;
                                        }
                                    }
                                };
                                this.arrayOfGridColumns[this.agentGrids[i].grid].push(columnJson);
                            });
                        }
                        this.getAgentMaintenanceGridConfigs();
                    }
                }
            }
        });
    }

    getGridMaintenanceConfig(columns, agent) {
        let self = this;
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = columns;
        let parentGridIndex = this.agentParentGrids.findIndex(row => row.grid == agent);
        if (parentGridIndex > -1) {
            gridConfig.bindingOptions = {};
            gridConfig.dataSource = this.paginatedGridDataSource[agent];
            gridConfig.remoteOperations = {
                "groupPaging": true
            };
        }
        gridConfig.scrolling = {
            "mode": 'none'
        };
        gridConfig.paging = {
            "enabled":  true,
            "pageSize": 50
        };
        gridConfig.pager = {
            "showPageSizeSelector": true,
            "allowedPageSizes":     [ 50, 100, 200 ],
            "showInfo":             true
        };
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": !this.screenIsViewOnly,
        };
        if (agent != this.agentGrids[0].grid) {
            gridConfig.columnChooser = {
                "visible": false,
                "enabled": false
            };
        }
        gridConfig.selection = {
            "mode": 'multiple'
        };

        gridConfig.onCellClick = ( e ) => {
            if (self.editedGridRows[agent] != null) {
                e.cancel = true;
                if (self.editedGridRows[agent] !== e.rowIndex) {
                    e.component.selectRowsByIndexes( self.editedGridRows[agent] );
                    let message = this.vari[0].PLEASE_SAVE_OR_CANCEL_ROW_CHANGES_FOR_HOST_RECORD;
                    this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            }
        };

        gridConfig.onEditingStart = ( e ) => {
            $log.info( 'onEditingStart', e );
            let index = self.agentMaintenanceGrid[agent].indexOf(e.data);
            if (self.editedGridRows[agent] != null && self.editedGridRows[agent] != index) {
                e.cancel = true;
                e.component.selectRowsByIndexes( self.editedGridRows[agent] );
            }
        };

        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            if (agent === this.agentGrids[0].grid) {
                let columnChooserView = e.component.getView("columnChooserView");
                if (!columnChooserView._popupContainer) {
                    columnChooserView._initializePopupContainer();
                    columnChooserView.render();
                    columnChooserView._popupContainer.on("shown", function (f) {
                        console.info('colum chooser open event');
                        self.initDragging(e.component, self);
                    });
                } else {
                    self.initDragging(e.component, self);
                }
            }
        };
        if (parentGridIndex === -1) {
            gridConfig.onRowUpdated = (e) => {
                e.data.isEdited = true;
                self.domain.recordEdited = true;
            };
        }
        return gridConfig;
    }

    getBoundType() {
        let interfaceType = this.queryData && this.queryData.interfaceType ? this.queryData.interfaceType : "";
        if (interfaceType.includes("QATO")) {
            return "out";
        } else if (interfaceType.includes("TOQA")) {
            return "in";
        }
        return interfaceType;
    }

    getAgentGridComponents() {
        let agentType = this.queryData ? this.queryData.agentType : "";
        this.agentMaintenanceGrid = {};
        this.agentGrids = [];
        this.agentParentGrids = [];
        this.gridAgentMaintenanceContainer = {};
        this.gridAgentMaintenanceConfig = {};
        this.paginatedGridDataSource = {};
        this.arrayOfGridColumns = {};
        this.agentGridDataBackup = {};
        this.boundType = this.getBoundType();
        let agent;
        switch (agentType) {
            case "LaborDataSync":
                agent = {
                    "grid": "externalClockData"
                };
                this.agentGrids.push(agent);
                this.agentParentGrids.push(agent);
                this.gridAgentMaintenanceContainer[agent.grid] = this.basicGridContainerName + agent.grid;
                this.arrayOfGridColumns[agent.grid] = [];
                this.gridLabel[agent.grid] = this.vari[0].EXTERNAL_CLOCK_DATA;
                break;
            default:
                break;
        }
    }

    getAgentMaintenanceGridConfigs() {
        for (let i = 0; i < this.agentGrids.length; i++) {
            this.gridAgentMaintenanceConfig[this.agentGrids[i].grid] = this.getGridMaintenanceConfig(this.arrayOfGridColumns[this.agentGrids[i].grid], this.agentGrids[i].grid);
        }
    }

    saveAgentGridMaintenanceData(fromResend, fromPurge) {
        let toBeSavedOrUpdatedRows = [];
        let saveRequest = {};
        if (fromResend || fromPurge) {
            if (this.domain.recordEdited) {
                let message = this.vari[0].PLEASE_SAVE_OR_CANCEL_YOUR_CHANGES_BEFORE_CONTINUING;
                this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
                return;
            }
        }
        for (let i = 0; i < this.agentGrids.length; i++) {
            let dataGrid = getGridInstance(this.gridAgentMaintenanceContainer[this.agentGrids[i].grid]);
            let rows = dataGrid.getSelectedRowsData();
            let editedRows = this.agentMaintenanceGrid[this.agentGrids[i].grid].filter(row => row.isEdited);
            let rowsToValidate = (fromResend || fromPurge) ? rows : editedRows;
            let validationResult = this.getUpdatedRowsValidationResult(rowsToValidate);
            if (validationResult) {
                let warningMessage = this.vari[0].INVALID_DATA_AGENT_MAINTENANCE.replace('%type%', validationResult.type).replace('%value%', validationResult.value).replace('%data%', validationResult.validData);
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                return;
            }
            if (fromResend || fromPurge) {
                let updatedRows = [];
                for (let j = 0; j < rows.length; j++) {
                    if (fromResend && rows[j].rstatus && rows[j].rstatus == 'E') {
                        if (rows[j].rstatus) {
                            rows[j].rstatus = 'A';
                        } else if (rows[j].transtat) {
                            rows[j].transtat = 'R';
                        }
                        updatedRows.push(rows[j]);
                    } else if (fromPurge && rows[j].rstatus && rows[j].rstatus == 'E') {
                        if (rows[j].rstatus) {
                            rows[j].rstatus = 'I';
                        } else if (rows[j].transtat) {
                            rows[j].transtat = 'C';
                        }
                        updatedRows.push(rows[j]);
                    }
                }
                toBeSavedOrUpdatedRows.push(updatedRows);
            } else {
                toBeSavedOrUpdatedRows.push(editedRows);
            }
        }
        switch (this.queryData.agentType) {
            case "LaborDataSync":
                saveRequest.externalClockDataList = toBeSavedOrUpdatedRows[0];
                break;
            default:
                break;
        }
        let params = {
            "savedOrUpdatedObj": saveRequest,
            "agentType":         this.queryData.agentType,
            "businessUnit":      this.queryData.businessUnit
        };

        this.dataService.saveAgentMaintenanceGridData(params).then(data => {
            let message = data.data.message;
            if (message) {
                this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.refreshGrids();
                this.domain.recordEdited = false;
                this.editedGridRows = [];
            }
        });
    }

    cancelAgentGridMaintenanceEdits() {
        this.refreshGrids();
        this.domain.recordEdited = false;
        this.editedGridRows = [];
    }

    disableResendSelected() {
        let disableFlag = true;
        for (let i = 0; i < this.agentGrids.length; i++) {
            let dataGrid = getGridInstance(this.gridAgentMaintenanceContainer[this.agentGrids[i].grid]);
            let rows = dataGrid ? dataGrid.getSelectedRowsData() : [];
            if (rows && rows.length > 0) {
                rows.forEach(row => {
                    if (row.rStatus == 'E') {
                        disableFlag = false;
                    }
                });
            }
            if (!disableFlag) {
                break;
            }
        }
        return disableFlag;
    }

    disablePurgeSelected() {
        let disableFlag = true;
        for (let i = 0; i < this.agentGrids.length; i++) {
            let dataGrid = getGridInstance(this.gridAgentMaintenanceContainer[this.agentGrids[i].grid]);
            let rows = dataGrid ? dataGrid.getSelectedRowsData() : [];
            if (rows && rows.length > 0) {
                rows.forEach(row => {
                    if (row.rStatus == 'E') {
                        disableFlag = false;
                    }
                });
            }
            if (!disableFlag) {
                break;
            }
        }
        return disableFlag;
    }

    toggleSwitchToShowRecords(state) {
        switch (state) {
            case "PENDING":
                this.showPendingRecords = !this.showPendingRecords;
                break;
            case "SENT":
                this.showSentRecords = !this.showSentRecords;
                break;
            case "TIMEOUTS":
                this.showTimeoutsRecords = !this.showTimeoutsRecords;
                break;
            case "ERROR":
                this.showErrorRecords = !this.showErrorRecords;
                break;
            default:
                break;
        }
        this.refreshGrids();
    }

    getUpdatedRowsValidationResult(row) {
        let validRStatus = [ 'A', 'E', 'I', 'T' ];
        if (row.length <= 0) {
            return null;
        }
        for (let j = 0; j < row.length; j++) {
            if (row[j].rstatus) {
                if (!validRStatus.includes(row[j].rstatus)) {
                    return {
                        "type":      'RStatus',
                        "value":     row[j].rstatus,
                        "validData": validRStatus
                    };
                }
            }
        }
        return null;
    }

    initDragging(gridInstance, self) {
        $(".dx-treeview-node-container").find('.dx-treeview-node').draggable({
            "cursor": "move",
            "helper": 'clone',
            "scroll": true,
            "start":  function (event, ui) {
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
            "drop":       function (event, ui) {
                gridInstance.beginUpdate();
                let columnChooserView = gridInstance.getView("columnChooserView");
                let visibleColumns = columnChooserView._columnsController._columns;
                let draggingRowKey = self.getColumnIndex(visibleColumns, ui.draggable.data("itemId"));
                let targetRowKey = self.getColumnIndex(visibleColumns, $(event.target).data("itemId"));

                let draggingIndex = null;
                let targetIndex = null;
                let dragginColumn = gridInstance.columnOption(ui.draggable.data("itemId"));
                let targetColumn = gridInstance.columnOption($(event.target).data("itemId"));

                draggingIndex = draggingRowKey;
                targetIndex = targetRowKey;
                var draggingDirection = (targetColumn.visibleIndex < dragginColumn.visibleIndex) ? 1 : -1;
                var moveTo = angular.copy(visibleColumns[targetColumn.visibleIndex]);
                for (var dataIndex = 0; dataIndex < visibleColumns.length; dataIndex++) {
                    if ((visibleColumns[dataIndex].visibleIndex > Math.min(targetColumn.visibleIndex, dragginColumn.visibleIndex)) && (visibleColumns[dataIndex].visibleIndex < Math.max(targetColumn.visibleIndex, dragginColumn.visibleIndex))) {
                        let updatedIndex = visibleColumns[dataIndex].visibleIndex + draggingDirection;
                        visibleColumns[dataIndex].visibleIndex = updatedIndex;
                    }
                }
                visibleColumns[targetIndex].visibleIndex = visibleColumns[targetIndex].visibleIndex + draggingDirection;
                visibleColumns[draggingIndex].visibleIndex = moveTo.visibleIndex;
                let allOptions = gridInstance.option();
                allOptions.customizeColumns(visibleColumns, true);
                columnChooserView._updateList(true);
                gridInstance.option("columns", visibleColumns);

                gridInstance.endUpdate();

                gridInstance.refresh();
            }
        });
    }

    getColumnIndex(columns, dataIndex) {
        for (let i = 0; i < columns.length; i++) {
            if (columns[i].index == dataIndex) {
                return i;
            }
        }
    }

    processGridData(data) {
        let allStageTableNames = Object.keys(data);
        let stgTablesForCurrentAgent = [];
        allStageTableNames.forEach(element => {
            if (data[element] != null) {
                stgTablesForCurrentAgent.push({
                    "tableName": element,
                    "tableData": data[element]
                });
            }
        });
        stgTablesForCurrentAgent.forEach(table => {
            table.tableData.forEach(record => {
                if (record.rStatus) {
                    record.agentStat = record.rStatus === 'E' ? 'FAILURE' : 'SUCCESS';
                } else if (record.transtat) {
                    record.agentStat = record.transtat === 'E' ? 'FAILURE' : 'SUCCESS';
                }
            });
            data[table.tableName] = table.tableData;
        });
        return data;
    }

    initializeGridPaginatedDataSource() {
        let self = this;
        for (let i = 0; i < this.agentParentGrids.length; i++) {
            this.paginatedGridDataSource[this.agentParentGrids[i].grid] = new DevExpress.data.CustomStore({
                "load": (loadOptions) => {
                    if (self.objectIsEmpty(self.queryData)) {
                        return Promise.resolve({
                            "data":       [],
                            "totalCount": 0
                        });
                    }
                    if (self.domain.recordEdited) {
                        if (self.editedNow) {
                            self.editedNow = false;
                        }
                        // else {
                        //     let message = self.vari[0].PLEASE_SAVE_OR_CANCEL_YOUR_CHANGES_BEFORE_CONTINUING;
                        //     self.messageDialogBoxService.show(message, self.enums.MESSAGE_DIALOG_BOX.OK);
                        // }
                        return Promise.resolve({
                            "data":       self.agentMaintenanceGrid[self.agentParentGrids[i].grid],
                            "totalCount": self.totalCountList[self.agentParentGrids[i].grid]
                        });
                    }
                    let params = {};
                    if (loadOptions.skip == 0 || loadOptions.skip) {
                        params.skipRows = loadOptions.skip;
                    }
                    if (loadOptions.take == 0 || loadOptions.take != null) {
                        params.takeRows = loadOptions.take;
                    }
                    if (loadOptions.sort && loadOptions.sort.length > 0) {
                        params.sortOptions = [];
                        loadOptions.sort.forEach(option => {
                            if (option.selector == "agentStat") {
                                this.agentStatSort = option;
                            } else {
                                params.sortOptions.push(option);
                            }
                        });
                    }
                    if (loadOptions.filter && loadOptions.filter.length > 0) {
                        let filterOptions = [];
                        self.prepareFilterOptionsList(loadOptions.filter, filterOptions, self.agentParentGrids[i].grid);
                        params.filterOptions = filterOptions;
                    }
                    params.parentTable = self.agentParentGrids[i].grid;
                    if (loadOptions.requireTotalCount) {  // force load
                        params.requireTotalCount = true;
                        return self.getPaginatedAgentMaintenanceGridData(params);
                    } else {
                        if ("select" in loadOptions) {
                            let dataGrid = getGridInstance(self.gridAgentMaintenanceContainer[self.agentParentGrids[i].grid]);

                            if (this.allSelected) {
                                let keys = dataGrid.getSelectedRowKeys();
                                dataGrid.deselectRows(keys);
                            } else {
                                dataGrid.selectRows(self.agentMaintenanceGrid[self.agentParentGrids[i].grid]);
                            }

                            self.allSelected = !self.allSelected;
                        }
                    }
                },
                "update": function (key, values) {
                    key.isEdited = true;
                    self.domain.recordEdited = true;
                    self.editedNow = true;
                    let dataGrid = getGridInstance(self.gridAgentMaintenanceContainer[self.agentParentGrids[i].grid]);
                    self.agentMaintenanceGrid[self.agentParentGrids[i].grid] = dataGrid.getDataSource()._items;
                    let editedIndex = dataGrid.getRowIndexByKey(key);
                    self.editedGridRows[self.agentParentGrids[i].grid] = editedIndex;
                    self.agentMaintenanceGrid[self.agentParentGrids[i].grid][editedIndex] = { ...self.agentMaintenanceGrid[self.agentParentGrids[i].grid][editedIndex],
                        ...values };
                    return Promise.resolve();
                }
            });
        }
    }

    getPaginatedAgentMaintenanceGridData(paginateParams) {
        let params = {
            ...paginateParams,
            "agentType":        this.queryData ? this.queryData.agentType : "",
            "filteredStatuses": this.getFilteredStatuses(),
            "boundType":        this.boundType,
            "businessUnit":     this.queryData.businessUnit
        };
        return this.dataService.getAgentMaintenanceGridData(params).then(data => {
            let message = data.data.message;
            if (message) {
                this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
                return {
                    "data":       [],
                    "totalCount": 0
                };
            } else {
                if (data.data.gridData) {
                    this.domain.recordEdited = false;
                    this.editedGridRows = [];
                    let agentGridData = this.processGridData(data.data.gridData);
                    this.totalCountList[params.parentTable] = data.data.totalCount;
                    let dataSource = this.distributePaginatedAgentGridData(agentGridData, params.parentTable);
                    if (dataSource.length > 0 && this.agentStatFilter.length > 0) {
                        dataSource = this.applyFilters(dataSource, this.agentStatFilter);
                        this.agentStatFilter = [];
                    }
                    if (dataSource.length > 0 && this.agentStatSort) {
                        if (this.agentStatSort.desc) {
                            dataSource.sort((a, b) => b.agentStat - a.agentStat);
                        } else {
                            dataSource.sort((a, b) => a.agentStat - b.agentStat);
                        }
                        this.agentStatSort = null;
                    }
                    return {
                        "data":       dataSource,
                        "totalCount": data.data.totalCount
                    };
                }
            }
        });
    }

    distributePaginatedAgentGridData(agentGridData) {
        switch (this.queryData.agentType) {
            case "LaborDataSync":
                this.agentMaintenanceGrid[this.agentGrids[0].grid] = agentGridData.externalClockDataList ? agentGridData.externalClockDataList : [];
                return this.agentMaintenanceGrid[this.agentGrids[0].grid];
            default:
                break;
        }
        return [];
    }

    prepareFilterOptionsList(gridFilters, filterOptionsList, agentGrid) {
        let dataGrid = getGridInstance(this.gridAgentMaintenanceContainer[agentGrid]);
        if (gridFilters[0] === "!") {
            if (gridFilters[1][1] === "or") {
                for (let i = 0; i < gridFilters[1].length; i = i + 2) {
                    gridFilters[1][i][1] = "<>";
                }
            } else {
                gridFilters[1][1] = "<>";
            }
            this.prepareFilterOptionsList(gridFilters[1], filterOptionsList, agentGrid);
            return;
        }
        if (gridFilters[1] !== "and" && gridFilters[1] !== "or") {
            if (filterOptionsList.length > 0) {
                let index = filterOptionsList.findIndex(row => (row.fieldName == gridFilters[0] &&
                    row.filterType == gridFilters[1]));
                if (index > -1) {
                    this.addFilterValue(filterOptionsList[index], gridFilters[2]);
                    return;
                }
            }
            let newFilter = {
                "fieldName":  gridFilters[0],
                "filterType": gridFilters[1]
            };
            newFilter.filterDataType = dataGrid.columnOption(gridFilters[0], "dataType");
            this.addFilterValue(newFilter, gridFilters[2]);
            if (gridFilters[0] == "agentStat") {
                this.agentStatFilter.push(newFilter);
            } else {
                filterOptionsList.push(newFilter);
            }
            return;
        } else if ((gridFilters[0][1] == "<" && gridFilters[2][1] == ">=") || (gridFilters[0][1] == ">=" && gridFilters[2][1] == "<") &&
            dataGrid.columnOption(gridFilters[0][0], "dataType") == "date" && gridFilters[0][0] == gridFilters[2][0]) {
            gridFilters[0][1] = gridFilters[1] === "or" ? "<>" : "=";
            gridFilters[2][1] = gridFilters[1] === "or" ? "<>" : "=";
            this.prepareFilterOptionsList(gridFilters[0], filterOptionsList, agentGrid);
            this.prepareFilterOptionsList(gridFilters[2], filterOptionsList, agentGrid);
        } else {
            this.prepareFilterOptionsList(gridFilters[0], filterOptionsList, agentGrid);
            let tempFilters = gridFilters.length > 3 ? gridFilters.slice(2, gridFilters.length) : gridFilters[2];
            this.prepareFilterOptionsList(tempFilters, filterOptionsList, agentGrid);
        }
    }

    addFilterValue(filterOption, value) {
        switch (filterOption.filterDataType) {
            case "string":
                filterOption.stringValues = filterOption.stringValues ? filterOption.stringValues : [];
                filterOption.stringValues.push(value);
                break;
            case "number":
                filterOption.numberValues = filterOption.numberValues ? filterOption.numberValues : [];
                filterOption.numberValues.push(value);
                break;
            case "date":
                filterOption.dateValues = filterOption.dateValues ? filterOption.dateValues : [];
                filterOption.dateValues.push(value);
                break;
        }
    }

    refreshGrids() {
        for (let i = 0; i < this.agentParentGrids.length; i++) {
            $("#" + this.gridAgentMaintenanceContainer[this.agentParentGrids[i].grid]).dxDataGrid('instance').refresh();
        }
    }

    applyFilters(dataSource, filterOptions) {
        filterOptions.forEach(option => {
            if (dataSource.length > 0) {
                switch (option.filterType) {
                    case "contains":
                        dataSource = dataSource.filter(row => row.agentStat.includes( option.stringValues[0]));
                        break;
                    case "notcontains":
                        dataSource = dataSource.filter(row => !row.agentStat.includes( option.stringValues[0]));
                        break;
                    case "startswith":
                        dataSource = dataSource.filter(row => row.agentStat.startsWith( option.stringValues[0]));
                        break;
                    case "endswith":
                        dataSource = dataSource.filter(row => row.agentStat.endsWith( option.stringValues[0]));
                        break;
                    case "=":
                        dataSource = dataSource.filter(row => row.agentStat === option.stringValues[0]);
                        break;
                    case "<>":
                        dataSource = dataSource.filter(row => row.agentStat !== option.stringValues[0]);
                        break;
                    default:
                        break;
                }
            }
        });
        return dataSource;
    }

    getFilteredStatuses() {
        let filteredStatuses = [];
        if (this.showPendingRecords) {
            if (this.boundType == "in" || this.boundType == "CRONS") {
                filteredStatuses.push('A');
            } else if (this.boundType == "out") {
                filteredStatuses.push('R');
            }
        }

        if (this.showSentRecords) {
            filteredStatuses.push('I');
        }

        if (this.showTimeoutsRecords) {
            filteredStatuses.push('T');
        }

        if (this.showErrorRecords) {
            filteredStatuses.push('E');
        }
        return filteredStatuses;
    }
}

export default maintainenceController;
