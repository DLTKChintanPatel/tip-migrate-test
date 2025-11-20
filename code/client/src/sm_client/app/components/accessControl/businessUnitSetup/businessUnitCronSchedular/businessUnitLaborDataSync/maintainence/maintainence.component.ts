import { AfterViewInit, OnInit, OnDestroy, Component, ViewChild, ViewChildren, QueryList } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { GridComponent } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { dateToFrmtDate } from "src/sm_client/app/utils/dateUtils";
import { BusinessUnitSetupDomain } from "../../../businessUnitSetup.domain";
import { BusinessUnitLaborDataSyncDomain } from "../businessUnitLaborDataSync.domain";
import { BusinessUnitLaborDataSyncService } from "../businessUnitLaborDataSync.service";
import { BusinessUnitLaborDataSyncCommonController } from "../businessUnitLaborDataSyncCommon.controller";
import { MaintainenceService } from "./maintainence.service";
import { TipGridConfig } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { GridHelper } from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import { GetAgentMaintenanceGridColumnsRequestDTO } from "src/sm_client/app/common/dataservice/dto/getAgentMaintenanceGridColumnsRequestDTO.model";
import * as lodash from 'lodash';
import { GRID_CONTAINERS_GENERIC_NAMES } from "src/sm_client/app/components/common/enums-angular";
import CustomStore from "devextreme/data/custom_store";
import { AgentInfoDTO } from "src/sm_client/app/common/dataservice/dto/agentInfoDTO.model";
import { objectIsEmpty } from "src/sm_client/app/utils/objectUtils";
import { FilterDescriptor, LoadOptions } from "devextreme/data";
import { GetAgentMaintenanceGridDataRequestDTO } from "src/sm_client/app/common/dataservice/dto/getAgentMaintenanceGridDataRequestDTO.model";
import { firstValueFrom } from "src/sm_client/app/utils/observableUtils";
import { GetAgentMaintenanceGridGenericDataDTO } from "src/sm_client/app/common/dataservice/dto/getAgentMaintenanceGridGenericDataDTO.model";
import { SaveAgentGridMaintenanceDataRequestDTO } from "src/sm_client/app/common/dataservice/dto/saveAgentGridMaintenanceDataRequestDTO.model";
import dxDataGrid from "devextreme/ui/data_grid";

@Component({
    selector: 'maintainence',
    templateUrl: "./maintainence.html",
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule
    ],    
})
export class MaintainenceComponent extends BusinessUnitLaborDataSyncCommonController implements OnInit, AfterViewInit, OnDestroy {
    
    interfaceServer: string[] = [];
    queryData: AgentInfoDTO;
    agentGrids: {grid: string}[] = [];
    agentMaintenanceGrid: Map<string,any>;
    arrayOfGridColumns: Map<string,any>;
    agentParentGrids: {grid: string}[] = [];
    paginatedGridDataSource: Map<string, CustomStore>;
    editedGridRows: Map<string, number>;
    gridAgentMaintenanceContainer: Map<string, string>;
    gridAgentMaintenanceConfig: Map<string, TipGridConfig<any>>;
    boundType: string;
    gridLabel: Map<string, string>;
    basicGridContainerName: string;
    showPendingRecords: boolean;
    showSentRecords: boolean;
    showTimeoutsRecords: boolean;
    showErrorRecords: boolean;
    showAllRecords: boolean;
    agentStatFilter: {fieldName: string, fieldType: string}[] = [];
    agentStatSort: any;
    totalCountList: Map<string, number>;
    allSelected: boolean;
    gridHelperList: GridHelper[];
    editedNow: boolean;
    isExporting: boolean = false;

    @ViewChildren(GridComponent) gridComponents: QueryList<GridComponent>;

    constructor(private maintainenceService: MaintainenceService, businessUnitLaborDataSyncService: BusinessUnitLaborDataSyncService,
        public domain: BusinessUnitLaborDataSyncDomain, public businessSetupDomain: BusinessUnitSetupDomain, tipSharedService: TipSharedService, router: Router) {
            super("maintainence", businessUnitLaborDataSyncService, domain, businessSetupDomain, tipSharedService, router);
     }
    ngOnInit(): void {
        super.onInit();
        this.userData = this.angularDataService.getUser().getUserData();
        this.interfaceServer = [];
        this.queryData = this.domain.agentData ? lodash.cloneDeep(this.domain.agentData) : {};
        this.gridLabel = new Map();
        this.totalCountList = new Map();
        this.allSelected = false;
        this.editedGridRows = new Map();
        this.getActiveRecords();
        this.agentStatFilter = [];
        this.agentStatSort = null;

        this.showPendingRecords = false;
        this.showSentRecords = false;
        this.showTimeoutsRecords = false;
        this.showErrorRecords = true;
        this.showAllRecords = false;
        this.basicGridContainerName = GRID_CONTAINERS_GENERIC_NAMES.GRID_AGENT_MAINTENANCE_CONTAINER;
        this.getAgentGridComponents();
    
    }
    ngAfterViewInit(): void {
        
        this.initializeGridPaginatedDataSource();
        this.getAgentMaintenanceGridColumns(this.vari[0]);

    }
    ngOnDestroy(): void {
        super.onDestroy();
    }

    getActiveRecords() {
        this.getServerInfo();
    }

    getServerInfo() {
        this.maintainenceService.getAgentServers().subscribe(data => {
            if (data.agentServers) {
                this.interfaceServer = data.agentServers;
            } else {
                this.interfaceServer = [];
            }
           
        });
    }

    getAgentMaintenanceGridColumns(lang) {
        if (!this.queryData) {
            return;
        }
        let params: GetAgentMaintenanceGridColumnsRequestDTO = {
            "agentType":    this.queryData.agentType,
            "businessUnit": this.queryData.businessUnit,
            "hostMrpType":  this.queryData.mrpType,
            "boundType":    this.getBoundType(),
        };
      
        this.maintainenceService.getAgentMaintenanceGridColumns(params).subscribe(data => {
            let message = data.message;
            if (message) {
                this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (data.columns && data.columns.length > 0) {
                    let agentClasses = data.columns;
                    if (this.agentGrids.length == agentClasses.length) {
                        for (let i = 0; i < agentClasses.length; i++) {
                            agentClasses[i].forEach(column => {
                                let columnJson: any = {};
                                columnJson.dataField = column.columnName;
                                columnJson.dataType = column.dataType;
                                columnJson.allowEditing = column.isEditable ? true : false;
                                if (!column.isEditable) {
                                    columnJson.cssClass = 'readonly';
                                }
                                columnJson.headerFilter = {
                                    "dataSource": {
                                        "load":  () => {
                                            let uniquePriorities = [ ...new Set(this.agentMaintenanceGrid[this.agentGrids[i].grid].map(row => row[column.columnName])) ];
                                            let result = [];
                                            uniquePriorities.forEach(uniquePriority => {
                                                let text = uniquePriority ? columnJson.dataType == "date" ? dateToFrmtDate(uniquePriority) : uniquePriority : "(Blanks)";
                                                let existIndex = result.findIndex(element => element.text === text);
                                                if (existIndex == -1) {
                                                    result.push({
                                                        "text":  text,
                                                        "value": (columnJson.dataType == "date" && text != "(Blanks)") ? new Date(uniquePriority as string) : uniquePriority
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

        let gridConfig = GridComponent.getGridDefaultConfig(this.gridAgentMaintenanceContainer[agent.grid]);
        gridConfig.columns = columns;
        let parentGridIndex = this.agentParentGrids.findIndex(row => row.grid == agent);
        if (parentGridIndex > -1) {
           
            gridConfig.dataSource = this.paginatedGridDataSource[agent];
            gridConfig.remoteOperations = {
                "groupPaging": true
            };
        }
        gridConfig.scrolling.mode = 'standard';
        gridConfig.paging = {
            "enabled":  true,
            "pageSize": 50
        };
        gridConfig.pager = {
            "visible": true,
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
               
                "enabled": false
            };
        }
        gridConfig.selection = {
            "mode": 'multiple'
        };

        gridConfig.onCellClick = ( e ) => {
            if (this.editedGridRows.get(agent) != null) {
                let index = this.editedGridRows.get(agent)
                if (index !== e.rowIndex) {
                    e.component.selectRowsByIndexes([index]);
                    let message = this.vari[0].PLEASE_SAVE_OR_CANCEL_ROW_CHANGES_FOR_HOST_RECORD;
                    this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
                    return;
                }
            } else {
              if(e.column.dataField) {
                e.component.selectRowsByIndexes([e.rowIndex]);
              }   
            }
          
        };

        gridConfig.onEditingStart = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onEditingStart', e );
            let index = this.agentMaintenanceGrid[agent].indexOf(e.data);
            let editedIndex = this.editedGridRows.get(agent);
            if (editedIndex != null && editedIndex != index) {
                e.cancel = true;
                e.component.selectRowsByIndexes( [editedIndex] );
            } else if(editedIndex == null) {
                e.component.selectRows([e.data], false);
            }
        };
        gridConfig.onExporting = (e) => GridHelper.handleExporting(e, (value) => this.isExporting = value);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.onContentReady = (e) => {
            // TODO: Fix hlog usage - $log.info('onContentReady');
            if (agent === this.agentGrids[0].grid) {
                let columnChooserView = (e.component as any).getView("columnChooserView"); 
                if (!columnChooserView._popupContainer) {
                    columnChooserView._initializePopupContainer();
                    columnChooserView.render();
                    columnChooserView._popupContainer.on("shown", (f) => {
                        console.info('colum chooser open event');
                        this.initDragging(e.component);
                    });
                } else {
                    this.initDragging(e.component);
                }
            }
        };
        if (parentGridIndex === -1) {
            gridConfig.onRowUpdated = (e) => {
                e.data.isEdited = true;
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
        this.agentMaintenanceGrid = new Map();
        this.agentGrids = [];
        this.agentParentGrids = [];
        this.gridAgentMaintenanceContainer = new Map();
        this.gridAgentMaintenanceConfig = new Map();
        this.paginatedGridDataSource = new Map();
        this.arrayOfGridColumns = new Map();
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

    saveAgentGridMaintenanceData(fromResend: boolean, fromPurge: boolean) {
        let saveRequest: any = {};
        let toBeSavedOrUpdatedRows = this.getToBeSavedOrUpdatedRows(fromResend, fromPurge);
        if (this.queryData.agentType == "LaborDataSync") {
            saveRequest.externalClockDataList = toBeSavedOrUpdatedRows[0];
        }
        let params: SaveAgentGridMaintenanceDataRequestDTO = {
            "savedOrUpdatedObj": saveRequest,
            "agentType":         this.queryData.agentType,
            "businessUnit":      this.queryData.businessUnit
        };

        this.maintainenceService.saveAgentMaintenanceGridData(params).subscribe(data => {
            let message = data.message;
            if (message) {
                this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.refreshGrids();
                this.editedGridRows.clear();
            }
        });
    }

    cancelAgentGridMaintenanceEdits() {
        this.refreshGrids();
        this.editedGridRows.clear();
    }

    disableResendSelected() {
        if(!this.gridComponents) return ;
        let disableFlag = true;
        for (let i = 0; i < this.agentGrids.length; i++) {
            let container = this.gridAgentMaintenanceContainer[this.agentGrids[i].grid];
            
            let dataGrid = this.gridComponents.toArray()[i].getGridInstance();
           
            let rows = dataGrid ? dataGrid.getSelectedRowsData() : [];
            if (rows && rows.length > 0) {
                rows.forEach(row => {
                    if (row.rStatus == 'A') {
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
        if(!this.gridComponents) return ;
        let disableFlag = true;
        for (let i = 0; i < this.agentGrids.length; i++) {
            
            let dataGrid = this.gridComponents.toArray()[i].getGridInstance();
            let rows = dataGrid ? dataGrid.getSelectedRowsData() : [];
            if (rows && rows.length > 0) {
                rows.forEach(row => {
                    if (row.rStatus == 'A') {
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

    toggleSwitchToShowRecords(state: string) {
        switch (state) {
            case "PENDING":
                this.showPendingRecords = !this.showPendingRecords;
                this.turnShowAllOff(this.showPendingRecords);
                break;
            case "SENT":
                this.showSentRecords = !this.showSentRecords;
                this.turnShowAllOff(this.showSentRecords);
                break;
            case "TIMEOUTS":
                this.showTimeoutsRecords = !this.showTimeoutsRecords;
                this.turnShowAllOff(this.showTimeoutsRecords);
                break;
            case "ERROR":
                this.showErrorRecords = !this.showErrorRecords;
                this.turnShowAllOff(this.showErrorRecords);
                break;
            case "SHOWALL":
                this.showAllRecords = !this.showAllRecords;
                this.turnFiltersOffWhenShowAllIsOn();
                break;
            default:
                break;
        }
        this.refreshGrids();
    }

    turnShowAllOff(isFilteringOn: boolean): void {
        if(isFilteringOn) {
            this.showAllRecords = false;
        }
    }

    turnFiltersOffWhenShowAllIsOn(): void {
        if(this.showAllRecords) {
            this.showPendingRecords = false;
            this.showSentRecords = false;
            this.showTimeoutsRecords = false;
            this.showErrorRecords = false;
        }
    }

    getUpdatedRowsValidationResult(row) {
        let validRStatus = [ 'A', 'E', 'I', 'T' ];
        if (row.length <= 0) {
            return null;
        }
        for (let j = 0; j < row.length; j++) {
            if (row[j].rStatus) {
                if (!validRStatus.includes(row[j].rStatus)) {
                    return {
                        "type":      'RStatus',
                        "value":     row[j].rStatus,
                        "validData": validRStatus
                    };
                }
            }
        }
        return null;
    }

    initDragging(gridInstance: dxDataGrid) {
        ($(".dx-treeview-node-container").find('.dx-treeview-node') as any).draggable({
            "cursor": "move",
            "helper": 'clone',
            "scroll": true,
            "start":   (event, ui) => {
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

        ($(".dx-treeview-node-container").find('.dx-treeview-node') as any).droppable({
            "hoverClass": 'column-chooser-drop-hover',
            "drop":       (event, ui) => {
                gridInstance.beginUpdate();
                let columnChooserView = (gridInstance as any).getView("columnChooserView");
                let visibleColumns = columnChooserView._columnsController._columns;
                let draggingRowKey = this.getColumnIndex(visibleColumns, ui.draggable.data("itemId"));
                let targetRowKey = this.getColumnIndex(visibleColumns, $(event.target).data("itemId"));

                let draggingIndex = null;
                let targetIndex = null;
                let dragginColumn = gridInstance.columnOption(ui.draggable.data("itemId"));
                let targetColumn = gridInstance.columnOption($(event.target).data("itemId"));

                draggingIndex = draggingRowKey;
                targetIndex = targetRowKey;
                var draggingDirection = (targetColumn.visibleIndex < dragginColumn.visibleIndex) ? 1 : -1;
                var moveTo = lodash.cloneDeep(visibleColumns[targetColumn.visibleIndex]);
                for (var dataIndex = 0; dataIndex < visibleColumns.length; dataIndex++) {
                    if ((visibleColumns[dataIndex].visibleIndex > Math.min(targetColumn.visibleIndex, dragginColumn.visibleIndex)) && (visibleColumns[dataIndex].visibleIndex < Math.max(targetColumn.visibleIndex, dragginColumn.visibleIndex))) {
                        let updatedIndex = visibleColumns[dataIndex].visibleIndex + draggingDirection;
                        visibleColumns[dataIndex].visibleIndex = updatedIndex;
                    }
                }
                visibleColumns[targetIndex].visibleIndex = visibleColumns[targetIndex].visibleIndex + draggingDirection;
                visibleColumns[draggingIndex].visibleIndex = moveTo.visibleIndex;
                let allOptions = gridInstance.option();
                allOptions.customizeColumns(visibleColumns);
                columnChooserView._updateList(true);
                gridInstance.option("columns", visibleColumns);

                gridInstance.endUpdate();

                gridInstance.refresh();
            }
        });
    }

    getColumnIndex(columns: any, dataIndex: any) {
        for (let i = 0; i < columns.length; i++) {
            if (columns[i].index == dataIndex) {
                return i;
            }
        }
    }

    processGridData(data: GetAgentMaintenanceGridGenericDataDTO) {
        let allTableNames = Object.keys(data);
        let tablesForCurrentAgent = [];
        allTableNames.forEach(element => {
            if (data[element] != null) {
                tablesForCurrentAgent.push({
                    "tableName": element,
                    "tableData": data[element]
                });
            }
        });
        tablesForCurrentAgent.forEach(table => {
            table.tableData.forEach(record => {
                if (record.rStatus) {
                    record.agentStat = record.rStatus === 'E' ? 'FAILURE' : 'SUCCESS';
                }
            });
            data[table.tableName] = table.tableData;
        });
        return data;
    }

    initializeGridPaginatedDataSource() {
       
        for (let i = 0; i < this.agentParentGrids.length; i++) {
            this.paginatedGridDataSource[this.agentParentGrids[i].grid] = new CustomStore({
                "load": (loadOptions: LoadOptions) => {
                    if (objectIsEmpty(this.queryData)) {
                        return Promise.resolve({
                            "data":       [],
                            "totalCount": 0
                        });
                    }
                    let params: any = {};
                    if (loadOptions.skip == 0 || loadOptions.skip) {
                        params.skipRows = loadOptions.skip;
                    }
                    if (loadOptions.take == 0 || loadOptions.take != null) {
                        params.takeRows = loadOptions.take;
                    }
                    if (loadOptions.sort && (loadOptions.sort as any).length > 0) {
                        params.sortOptions = [];
                        (loadOptions.sort as any).forEach(option => {
                            if (option.selector == "agentStat") {
                                this.agentStatSort = option;
                            } else {
                                params.sortOptions.push(option);
                            }
                        });
                    } 

                    if (loadOptions.filter && loadOptions.filter.length > 0) {
                        let filterOptions = [];
                        this.prepareFilterOptionsList(loadOptions.filter, filterOptions, this.agentParentGrids[i].grid);
                        params.filterOptions = filterOptions;
                    }
                    params.parentTable = this.agentParentGrids[i].grid;
                    if (loadOptions.requireTotalCount || this.isExporting) {  // force load
                        params.requireTotalCount = true;
                        return this.getPaginatedAgentMaintenanceGridData(params);
                    } else {
                        if ("select" in loadOptions) {
                            let dataGrid = this.gridComponents.toArray()[i].getGridInstance();

                            if (this.allSelected) {
                                let keys = dataGrid.getSelectedRowKeys();
                                dataGrid.deselectRows(keys);
                            } else {
                                dataGrid.selectRows(this.agentMaintenanceGrid[this.agentParentGrids[i].grid], false);
                            }

                            this.allSelected = !this.allSelected;
                        }
                    }
                },
                "update":  (key, values) => {
                    key.isEdited = true;
                    this.editedNow = true;
                    let dataGrid = this.gridComponents.toArray()[i].getGridInstance();
                    this.agentMaintenanceGrid[this.agentParentGrids[i].grid] = dataGrid.getDataSource().items;
                    let editedIndex = dataGrid.getRowIndexByKey(key);
                    this.editedGridRows.set(this.agentParentGrids[i].grid, editedIndex);
                    this.agentMaintenanceGrid[this.agentParentGrids[i].grid][editedIndex] = { ...this.agentMaintenanceGrid[this.agentParentGrids[i].grid][editedIndex],
                        ...values };
                    return Promise.resolve();
                }
            });
        }
    }

    getPaginatedAgentMaintenanceGridData(paginateParams: any) {
        let params: GetAgentMaintenanceGridDataRequestDTO = {
            ...paginateParams,
            "agentType":        this.queryData ? this.queryData.agentType : "",
            "filteredStatuses": this.getFilteredStatuses(),
            "boundType":        this.boundType,
            "businessUnit":     this.queryData.businessUnit
        };
        return firstValueFrom(this.maintainenceService.getAgentMaintenanceGridData(params)).then(data => {
            let message = data.message;
            if (message) {
                this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
                return Promise.resolve({
                    "data":       [],
                    "totalCount": 0
                });
            } else {
                if (data.gridData) {
                    this.editedGridRows.clear();
                    let agentGridData = this.processGridData(data.gridData);
                    this.totalCountList[params.parentTable] = data.totalCount;
                    let dataSource = this.distributePaginatedAgentGridData(agentGridData);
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
                    return Promise.resolve({
                        "data":       dataSource,
                        "totalCount": data.totalCount
                    });
                }
            }
        });
    }

    distributePaginatedAgentGridData(agentGridData: GetAgentMaintenanceGridGenericDataDTO) {
        switch (this.queryData.agentType) {
            case "LaborDataSync":
                this.agentMaintenanceGrid[this.agentGrids[0].grid] = agentGridData.externalClockDataList ? agentGridData.externalClockDataList : [];
                return this.agentMaintenanceGrid[this.agentGrids[0].grid];
            default:
                break;
        }
        return [];
    }

    prepareFilterOptionsList(gridFilters: FilterDescriptor | Array<FilterDescriptor>, filterOptionsList: any, agentGrid: string) {
        let dataGrid = this.gridComponents.toArray()[0].getGridInstance();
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
            let newFilter: any = {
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

    addFilterValue(filterOption: any, value: any) {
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
            this.gridComponents.toArray()[i].getGridInstance().refresh();
        }
    }

    applyFilters(dataSource: any, filterOptions: any) {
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

        if (this.showAllRecords) {
            filteredStatuses.push('show_all');
        }
        return filteredStatuses;
    }

    getToBeSavedOrUpdatedRows(fromResend: boolean, fromPurge: boolean) {
        let toBeSavedOrUpdatedRows = [];
        for (let i = 0; i < this.agentGrids.length; i++) {
            // let dataGrid = getGridInstance(this.gridAgentMaintenanceContainer[this.agentGrids[i].grid]); // tod do
            let dataGrid = this.gridComponents.toArray()[i].getGridInstance();
            let rows = dataGrid.getSelectedRowsData();
            let editedRows = this.agentMaintenanceGrid[this.agentGrids[i].grid].filter(row => row.isEdited);
            let rowsToValidate = (fromResend || fromPurge) ? rows : editedRows;
            let validationResult = this.getUpdatedRowsValidationResult(rowsToValidate);
            if (validationResult) {
                let warningMessage = this.vari[0].INVALID_DATA_AGENT_MAINTENANCE.replace('%type%', validationResult.type).replace('%value%', validationResult.value).replace('%data%', validationResult.validData);
                this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                return;
            }
            if (fromResend || fromPurge) {
                let updatedRows = [];
                for (let j = 0; j < rows.length; j++) {
                    if (fromResend && rows[j].rStatus == 'T') {
                        rows[j].rStatus = 'A';
                        updatedRows.push(rows[j]);
                    } else if (fromPurge && rows[j].rStatus == 'T') {
                        rows[j].rStatus = 'I';
                        updatedRows.push(rows[j]);
                    }
                }
                toBeSavedOrUpdatedRows.push(updatedRows);
            } else {
                toBeSavedOrUpdatedRows.push(editedRows);
            }
        }
        return toBeSavedOrUpdatedRows;
    }

}

