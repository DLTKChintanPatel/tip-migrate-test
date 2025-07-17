import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { ShopFloorExecutionDomain } from "../shopFloorExecution.domain";
import { ShopFloorExecutionService } from "../shopFloorExecution.service";
import { ShopFloorExecutionCommonController } from "../shopFloorExecutionCommon.controller";
import { SfeListService } from "./sfeList.service";
import lodash from 'lodash';
import { StateParams } from "@uirouter/core";
import { ConditionFormatEvent, ConditionalFormatItem } from "../../tipBasicComponents/tip-condition-format/tip-condition-format.types";
import { TipBooleanType } from "src/sm_client/app/types/tipBasicTypes";
import { SfeQueryBuilderComponent } from "../../tipBasicComponents/sfe-query-builder/sfe-query-builder.component";
import { QueryConditionType, QueryDetailsType, SfeDefaultQueryType } from "../../tipBasicComponents/sfe-query-builder/sfe-query-builder.types";
import { GridComponent } from "../../tipBasicComponents/grid/grid.component";
import { TipConditionFormatComponent } from "../../tipBasicComponents/tip-condition-format/tip-condition-format.component";
import { GridHelper } from "../../tipBasicComponents/grid/gridHelper.util";
import moment from 'moment';
import { ModuleSetupRequestDTO } from "src/sm_client/app/common/dataservice/dto/moduleSetupRequestDTO.model";
import DataSource from "devextreme/data/data_source";
import dxDataGrid, { RowPreparedEvent, SelectionChangedEvent } from "devextreme/ui/data_grid";
import { ShopFloorWorkOrderItem } from "../shopFloorExecution.types";
import { TipGridColumn, TipGridConfig, TipGridConfigPreparationParams } from "../../tipBasicComponents/grid/grid.types";
import { QueryRequestDTO } from "src/sm_client/app/common/dataservice/dto/queryRequestDTO.model";
import { firstValueFrom } from "src/sm_client/app/utils/observableUtils";
import { map } from "rxjs/operators";
import { HttpResponse } from "@angular/common/http";
import { interval, Observable } from "rxjs";
import { MESSAGE_DIALOG_BOX } from "../../common/enums-angular";
import { dateToFrmtDateDetailsWithMilliSeconds, frmtDateToDate } from "src/sm_client/app/utils/dateUtils";
import { SnCustomElementDataDTO } from "src/sm_client/app/common/dataservice/dto/snCustomElementDataDTO.model";
import { SfeMaterialAllocationDTO } from "src/sm_client/app/common/dataservice/dto/sfeMaterialAllocationDTO.model";
import { CustomElementSaveRequestDto } from "src/sm_client/app/common/dataservice/dto/customElementSaveRequestDto.model";
import { CustomDataFieldDTO } from "src/sm_client/app/common/dataservice/dto/customDataFieldDTO.model";
import { UpdateWorkOrderOperationStepsRequestDTO } from "src/sm_client/app/common/dataservice/dto/updateWorkOrderOperationStepsRequestDTO.model";
import { isNullOrEmptyZeroAsNotNull, objectIsEmpty } from "src/sm_client/app/utils/objectUtils";
import CustomStore from "devextreme/data/custom_store";
import { QueryBuilderQueryType } from "../../tipBasicComponents/query-builder/query-builder.types";
import { listNullOrEmpty } from "src/sm_client/app/utils/listUtils";

@Component({
    selector: "sfe-list",
    templateUrl: "./sfeList.html"
})
export class SfeListComponent extends ShopFloorExecutionCommonController implements OnInit, OnDestroy, AfterViewInit {

    fromState: String;
    sfeListgridCanEdit: boolean;
    formattingConditions: ConditionalFormatItem[];
    clickTimer: any; 
    loadFunction: Function;
    stateParams: StateParams;
    currentDate: Date;
    sfeRowData: ShopFloorWorkOrderItem;
    queryResultPromise: Promise<any>;
    lastRowCLickedId: number;
    internalUserOrAdmin: boolean;
    queryPromise: Promise<any>;
    isExecutingQuery: boolean;
    showDataCapture: boolean = false;
    sfeListGridCustomStore: CustomStore | null = null;
    sfeTIListGridCustomStore: CustomStore | null = null;
    sfeRouteListGridCustomStore: CustomStore | null = null;
    isGridContentReadyExecuted: boolean = false;
    customDataFields: any;

    @ViewChild(SfeQueryBuilderComponent) sfeQueryBuilderComponet: SfeQueryBuilderComponent;

    @ViewChild('infoWoGrid') infoWoDataGrid: GridComponent;
    @ViewChild('infoTiGrid') infoTiDataGrid: GridComponent;
    @ViewChild('infoWoRouteGrid') infoWoRouteGrid: GridComponent;

    @ViewChild(TipConditionFormatComponent) conditionFormatComponent: TipConditionFormatComponent;
    
    constructor(public sfeListService: SfeListService, public domain: ShopFloorExecutionDomain, public tipSharedService: TipSharedService, 
        public shopFloorExecutionService: ShopFloorExecutionService) {
        super("sfeList", domain, tipSharedService, shopFloorExecutionService);
    }


    ngOnInit(): void {
        super.onInit();
        this.hideSideBar();
        this.fromState = this.tipSharedService.stateInfoService.getPreviousState();
        this.formattingConditions = [];
        this.hideFirstPane();
        super.disableSubMenu();

        this.sfeListgridCanEdit = false;

        this.loadFunction = this.executeQuery;
        this.clickTimer = null;
        this.domain.tab = 'LST';
        this.domain.listQuery = {
            "loadFunction":    this.setupCustomStoreForQuery.bind(this),
            "refreshFunction": this.refreshData.bind(this),
            "context":         this
        };
        this.domain.fullScreenDisable = true;
        this.domain.stepsToDisable = [];
        this.domain.stepsToColorGroups = [];
        let self = this;
        this.showDataCapture = false;
        this.isGridContentReadyExecuted = false;
        this.domain.gridStateInfo.listQueryInitiated  = false;

        this.stateParams = this.stateParams = this.tipSharedService.uiRouter.globals.params;
        let queryParams: any = lodash.get(this.stateParams, "data.params", null);
        // Previous grid data needs to be cleared when $stateParams has new query
        if (!lodash.isEmpty(queryParams)) {
            if (queryParams.isFromDashboard) {
                this.domain.isFromDashboard = true;
                this.domain.setQueryType("SFE_WO_ROUTE");
            } else {
                this.domain.clearInfoWo();
            }
        }
        this.vari = this.angularDataService.returnLanguage();

        super.subMenuDisableAll();

        this.subscribeToEventQueueService(this.domain, 'SFE_RECORD_CHANGED', () => {
            self.changeSelectedRowList(false, true);
        });

        this.subscribeToEventQueueService(this.domain, 'GROUP_MANAGEMENT_MODAL_CLOSED', () => {
            self.refreshData();
        });

        if (this.tipSharedService.stateInfoService.getPreviousState() && !this.tipSharedService.stateInfoService.getPreviousState().includes("app.shopfloorexecution")
            && !objectIsEmpty(this.domain.current.lastQuery) && (!queryParams || !queryParams.isFromDashboard)) {
            this.domain.reloadExistingGridData = true;
        }

        super.activate();

        this.getListCurrentDate();
    }

    ngOnDestroy(): void {
        // MEMORY LEAK FIX: Clean up interval timers to prevent memory leaks
        // These interval subscriptions are created in two places:
        // 1. Lines ~653-656: When tracking elapsed time with startStampClick()
        // 2. Lines ~1185-1190: During grid initialization for running timers
        // Without this cleanup, these continue running in the background even after
        // navigating away from this component, causing progressive browser slowdown
        if (this.domain.current && this.domain.current.intervals) {
            // Unsubscribe from each interval timer to stop background processing
            this.domain.current.intervals.forEach(intervalTimer => {
                if (intervalTimer) {
                    intervalTimer.unsubscribe();
                }
            });
            // Clear the array to help with garbage collection
            this.domain.current.intervals = [];
        }
        if (this.domain.gridStateInfo.selectedHeaderRowIndex != null) {
			this.domain.gridStateInfo.shouldUpdateSelectionOnNextLoad = true;
		}
        // Call parent class destroy method to handle other cleanup
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.initializeGridHelper();
        if (this.vari) {
            let origQueryType = this.domain.getQueryType();
            this.domain.setQueryType("SFE_WO");
            this.domain.infoWO.gridConfig = this.listGetGridConfig("SFE_WO");
            this.domain.setQueryType("SFE_TI");
            this.domain.infoTI.gridConfig = this.listGetGridConfig("SFE_TI");
            this.domain.setQueryType("SFE_WO_ROUTE");
            this.domain.infoWORoute.gridConfig = this.listGetGridConfig("SFE_WO_ROUTE");
            this.domain.setQueryType(origQueryType);
        } else {
            this.subscribeToEventQueueService(this.tipSharedService.appDomain, 'LANGUAGE_READY', () => {
                this.vari = this.angularDataService.returnLanguage();
                let origQueryType = this.domain.getQueryType();
                this.domain.setQueryType("SFE_WO");
                this.domain.infoWO.gridConfig = this.listGetGridConfig("SFE_WO");
                this.domain.setQueryType("SFE_TI");
                this.domain.infoTI.gridConfig = this.listGetGridConfig("SFE_TI");
                this.domain.setQueryType("SFE_WO_ROUTE");
                this.domain.infoWORoute.gridConfig = this.listGetGridConfig("SFE_WO_ROUTE");
                this.domain.setQueryType(origQueryType);
            });
        }
        if (this.stateParams.data) {
            let params = this.stateParams.data.params;
            let queryType = this.domain.getQueryType();
            this.domain.current.lastQuery = params;
            if (queryType === 'SFE_WO') {
                this.domain.infoWORoute.lastQuery = params;
            }
            this.domain.QEChoice = (params.QEChoice && params.QEChoice != "NO_COND") ? params.QEChoice : this.domain.QEChoice;
            this.qeQueryBegin(true, params);
        } else {
            this.refreshData();
        }
        this.conditionFormatComponent.setupConditionFormat()
    }

    initializeGridHelper(): void {
        this.domain.infoWO.gridHelper = new GridHelper(this.tipSharedService.angularDataService, this.domain.infoWO.gridContainer, this.domain.infoWO.genericName, 
                this.infoWoDataGrid.getGridInstance());
        this.domain.infoTI.gridHelper = new GridHelper(this.tipSharedService.angularDataService, this.domain.infoTI.gridContainer, this.domain.infoTI.genericName, 
                this.infoTiDataGrid.getGridInstance());
        this.domain.infoWORoute.gridHelper = new GridHelper(this.tipSharedService.angularDataService, this.domain.infoWORoute.gridContainer, this.domain.infoWORoute.genericName, 
                this.infoWoRouteGrid.getGridInstance());
        
    }

    getListCurrentDate(): void {
        this.angularDataService.getCurrentDBTime().subscribe(data => {
            if (data.message) {
                this.currentDate = new Date();
            } else {
                this.currentDate = moment(data.currentDate, "MM/DD/YYYY HH:mm:ss.SSS").toDate();
            }
        });
    }

    
    getTcmImSetup(e: any): void  {
        let params: ModuleSetupRequestDTO = {
            "businessUnit":  this.userData.businessUnit,
            "moduleType":    'TCM'
        };
        let self = this;
        this.sfeListService.getModuleSetupData(params).subscribe(result => {
            let data = result;
            if (data) {
                self.domain.moduleSetup = !!data.tcmPwadmin.conditionalFormattingAllowance;

                if (data.tcmPwadmin) {
                    setTimeout(()=>{
                        e.component.option({
                            "disabled": !self.domain.moduleSetup
                        });
                    }, 0);
                } else {
                    setTimeout(()=>{
                        e.component.option({
                            "disabled": false
                        });
                    }, 0);
                }
            }
        });
    }

    gotoClockedInTask(): void {
        let clock = this.domain.sfeClockState;
        // run main query
        let params: QueryBuilderQueryType = {};
        let tempCondition: QueryConditionType = {};
        let crit = [ tempCondition ];
        params.queryType = "SFE_WO";
        tempCondition.columnValue = 165;
        tempCondition.operationValue = "1";
        tempCondition.criteriaValue = [ clock.workOrder ];
        let allowedQueryTypes: string[] = ["SFE_WO", "SFE_WO_ROUTE"];
        if (!allowedQueryTypes.includes(this.domain.current.queryType)) {
            this.domain.setQueryType("SFE_WO");
            this.saveSessionVars();
        }
        let q: QueryDetailsType = {
            "conditions": crit
        };
        params.conditions = JSON.stringify(q);

        this.setupCustomStoreForQuery(params);

        this.queryResultPromise.then( () => {
            if (lodash.size(this.domain.current.gridData) > 0) {
                // run operations
                let rowData = this.domain.current.gridData[0];
                let promise = super.setSelectedWorkOrderData(rowData, false, 0, false);

                promise.then(() => {
                    this.domain.opListResPromise.then(() => {
                        if (lodash.size(this.domain.originalOperationGridData) > 0) {
                            // set selected operation to match clock
                            let found = false;
                            for (let i = 0; i < this.domain.originalOperationGridData.length; i++) {
                                let opData = this.domain.originalOperationGridData[i];
                                if (opData.operationCode === clock.operationCode &&
                                    opData.stepOrder === clock.stepOrder &&
                                    opData.stepOrderSub == clock.stepOrderSub) {
                                    super.setCurrentOperation(opData);
                                    found = true;
                                    break;
                                }
                            }
                            // go to instructions
                            if (found) {
                                this.navigateToInstructionTab(rowData);
                            }
                        }
                    });
                });
            }
        });
    }

    prepareGetGridConfigParams(queryType: string): TipGridConfigPreparationParams {
        return {
            "isListGrid": true,
            "dataSource": this.getCustomtStoreByQueryType(queryType),
            "gridContainer": this.getGridContainerBasedOnQueryType(queryType),
            "gridHelper": this.getGridHelperBasedOnQueryType(queryType),
            "performTaskAfterQueryFunc": () => this.buildAdditionalGridColumns(queryType),
            "onHeaderSelectionChangedFunc": (data, navigateToRecord) => this.listGridSelect(data, navigateToRecord),
            "isMultiSelect": queryType != 'SFE_TI'
        } as TipGridConfigPreparationParams;
    }

    buildAdditionalGridColumns(queryType) {
            // const dataGrid = this.getDataGridBasedOnQueryType(this.domain.current.queryType);
            // let columns;

            // if (queryType === 'SFE_TI') {
            //     columns = this.sfeListService.getListGridColumnsTI(this.vari[0]);
            // } else if (queryType == 'SFE_WO_ROUTE') {
            //     columns = this.sfeListService.getListGridColumnsWORoute(this.vari[0]);
            // } else {
            //     if (this.domain.current.showRouteOperations && this.domain.current.gridColumns) {
            //         columns = this.domain.current.gridColumns;
            //     } else {
            //         columns = this.sfeListService.getListGridColumnsWO(this.vari[0]);
            //     }
            // }
            let dataGrid = this.getDataGridBasedOnQueryType(queryType);
            this.addCustomSegmentInGrid(queryType, this.customDataFields, dataGrid, this);
            // let additionalColumns = GridHelper.getAdditionalGridColumns(this.vari[0], dataGrid, this.domain.getListGridCurrentPageResults(), columns, []);
            // additionalColumns = !listNullOrEmpty(additionalColumns) ? additionalColumns : columns;
            // return additionalColumns;
        }

    listGridSelect(rowData: ShopFloorWorkOrderItem, navigateToPage: boolean): void {
        this.domain.current.recordIndex = this.domain.gridStateInfo.selectedHeaderRowIndex;
        this.domain.selectedWorkOrderData = lodash.cloneDeep(rowData);
        this.changeSelectedRowList(navigateToPage, false);
    }

    listGetGridConfig(queryType): TipGridConfig<ShopFloorWorkOrderItem> {
        this.domain.current.mapSource = new DataSource({
            "store":    this.domain.current.gridData,
            "paginate": false
        });

        let dataGrid =  this.getDataGridComponentBasedOnQueryType(queryType);
        let gridConfig: TipGridConfig<ShopFloorWorkOrderItem> = dataGrid.getDefaultGridConfigWithPagination(this.prepareGetGridConfigParams(queryType));
        if (queryType === 'SFE_TI') {
            gridConfig.columns = this.sfeListService.getListGridColumnsTI(this.vari[0]);
        } else if (queryType == 'SFE_WO_ROUTE') {
            gridConfig.columns = this.sfeListService.getListGridColumnsWORoute(this.vari[0]);
        } else {
            if (this.domain.current.showRouteOperations && this.domain.current.gridColumns) {
                gridConfig.columns = this.domain.current.gridColumns;
            } else {
                gridConfig.columns = this.sfeListService.getListGridColumnsWO(this.vari[0]);
            }
        }
        const superOnIninitialized = gridConfig.onInitialized;
		gridConfig.onInitialized = (e) => {
			superOnIninitialized(e);
		}

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            e.component.beginUpdate();
            superOnContentReady(e);
            if (!this.isGridContentReadyExecuted && lodash.size(this.domain.current.gridData) <= 0) {
               this.sfeListGridContentReadyHandler(e);
            } 
            this.isGridContentReadyExecuted = true;
            e.component.endUpdate();
        };

        const superOnSelectionChanged = gridConfig.onSelectionChanged;
        gridConfig.onSelectionChanged = (e: SelectionChangedEvent<ShopFloorWorkOrderItem, ShopFloorWorkOrderItem>) => {
            superOnSelectionChanged(e);
            if (lodash.size(e.selectedRowsData) > 0) {
                if (this.domain.showGroupOperationList) {
                    this.domain.selectedGroupOperationListRows = lodash.cloneDeep(e.selectedRowsData);
                    this.deselectDuplicateRows(e);
                } else {
                    if (e.selectedRowsData.length > 1) {
                        if (e.currentSelectedRowKeys && e.currentSelectedRowKeys[0]) {
                            this.domain.selectedWorkOrderData = lodash.cloneDeep(e.currentSelectedRowKeys[0]);
                            e.component.selectRows([this.domain.selectedWorkOrderData], false);
                        }
                    }
                }
            } else {
                if (this.domain.showGroupOperationList) {
                    this.domain.selectedGroupOperationListRows = [];
                }
            }
            this.sfeRowData = e.selectedRowsData.length > 0 ? e.selectedRowsData[0] : {};
            let index: number = this.domain.current.gridResults.findIndex(item => item.gworkOrderOperStepsPk == this.sfeRowData.gworkOrderOperStepsPk && this.sfeRowData.workOrder === item.workOrder);
            // if (this.sfeRowData.workOrder != this.domain.selectedWorkOrderData.workOrder || this.sfeRowData.gworkOrderOperStepsPk != this.domain.selectedWorkOrderData.gworkOrderOperStepsPk) {
                let preventDispatchAction = lodash.size(this.domain.current.gridData) === 1 ? false : true;
                super.setSelectedWorkOrderData(this.sfeRowData, false, index >= 0 ? index : 0, false, preventDispatchAction);
            // }
            if (e.selectedRowsData.length < 1) {
                super.subMenuDisableAll();
            }
        };

        const superOnRowClick = gridConfig.onRowClick;
        gridConfig.onRowClick = (e) => {
            superOnRowClick(e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (this.clickTimer && this.lastRowCLickedId === e.rowIndex) {
                    clearTimeout(this.clickTimer);
                    this.clickTimer = null;
                    this.lastRowCLickedId = e.rowIndex;
                    if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                        let rowData = e.data;
                        let dataIndex = this.domain.current.gridData.indexOf(rowData);
                        let promise1 = this.setSelectedWorkOrderData(rowData, true, dataIndex, false);
                        promise1.then(() => {
                            this.navigateToInstructionTab(rowData);
                        });
                    }
                } else {
                    this.clickTimer = setTimeout(() => {
                        if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                            let rowData = e.data;
                            // this.scope.$emit( "SELECT_OPERATION_ROW", rowData );
                            let dataIndex = this.domain.current.gridData.indexOf(rowData);
                            this.setSelectedWorkOrderData(rowData, true, dataIndex, false);
                        }
                    }, 350);
                }
                this.lastRowCLickedId = e.rowIndex;
            }
        };

        let gridHelper: GridHelper = this.getGridHelperBasedOnQueryType(queryType);

        gridConfig.toolbar = gridHelper.getToolBarConfig(gridConfig.columns);
        if ( this.domain.getQueryType() != "SFE_TI") {
            gridConfig.toolbar.items.unshift(GridHelper.getConditionFormatConfig(this.vari[0], this.openConditionalFormattingModal.bind(this), (e) => {
                this.getTcmImSetup(e);
            }));
            gridConfig.toolbar.items.unshift(GridHelper.getSfeShowRouteOperationCheckboxConfig(this.vari[0], 
                this.domain.current.showRouteOperations ? this.domain.current.showRouteOperations : false,
                (data) => {
                    this.showRouteOperationCheckBoxOnValueChangedFunction(data);
                }
            ));
        }
        gridConfig.onRowPrepared = (e) => {
            if (e.rowType == 'data') {
                if (e.data.partIsOnHold == 'T' || (this.domain.showGroupOperationList && e.data.associatedToGroup)) {
                    e.rowElement.style.backgroundColor = "red";
                } else {
                    this.formatRows(e);
                }
            }
        };
        gridConfig.onCellPrepared = (e) => {
            if (e.rowType == "data" && e.column.dataField == "operationStatus") {
                if ((e.data.openNcCount == 0) && (e.data.closedNcCount > 0)) {
                    e.cellElement.classList.add('tip-purple-background');
                } else if ((e.data.openNcCount + e.data.closedNcCount) > 0) {
                    e.cellElement.classList.add('tip-red-background');
                } else if (e.data.operationStatus == "W" && ((e.data.openNcCount + e.data.closedNcCount) == 0)) {
                    e.cellElement.classList.add('tip-light-blue-background');
                } else if (e.data.operationStatus == "C" && ((e.data.openNcCount + e.data.closedNcCount) == 0)) {
                    e.cellElement.classList.add('tip-green-background');
                } else if (e.data.operationStatus == "S" && ((e.data.openNcCount + e.data.closedNcCount) == 0)) {
                    e.cellElement.classList.add('tip-yellow-background');
                } else if (e.data.operationStatus == "S" && (e.data.openFailchainNcCount > 0)) {
                    e.cellElement.classList.add('tip-orange-background');
                }
            }

            if (e.rowType == "data" && e.column.dataField == "openNcCount") {
                if (e.data.openNcCount && e.data.openNcCount > 0 ) {
                    e.cellElement.classList.add('tip-red-background');
                }
            }
        };
        return gridConfig;
    }

    sfeListGridContentReadyHandler(e): void {
        this.sfeRowData = null;
        super.setSelectedWorkOrderData(this.sfeRowData, false, 0, false);
        let columnCount = e.component.columnCount();
        let i;
        for (i = 0; i < columnCount; i++) {
            e.component.columnOption(i, 'selectedFilterOperation', undefined);
            e.component.columnOption(i, 'sortOrder', undefined);
            e.component.columnOption(i, 'filterValue', undefined);
        }
    }

    showRouteOperationCheckBoxOnValueChangedFunction(data: any): void {
        this.domain.isFromDashboard = false;
        this.domain.current.showRouteOperations = data.value;
        if (data.value) {
            this.domain.setQueryType("SFE_WO_ROUTE");
            this.domain.infoWORoute.gridConfig = this.listGetGridConfig("SFE_WO_ROUTE");
        } else {
            this.domain.isFromDashboard = false;
            this.domain.setQueryType("SFE_WO");
            this.domain.infoWO.gridConfig = this.listGetGridConfig("SFE_WO");
        }
        if (this.domain.current.lastQuery) {
            this.domain.current.lastQuery.showRouteOperations = data.value;
        }
        this.saveSessionVars();
        this.refreshData();
    }

    getGridContainerBasedOnQueryType(queryType: string): string {
        if(queryType == "SFE_WO") {
            return this.domain.infoWO.gridContainer;
        } else if(queryType == "SFE_TI") {
            return this.domain.infoTI.gridContainer;
        } else if(queryType == "SFE_WO_ROUTE") {
            return this.domain.infoWORoute.gridContainer;
        }
    }

    getCustomtStoreByQueryType (queryType: string): CustomStore | null {
        if(queryType == "SFE_WO") {
            return this.sfeListGridCustomStore;
        } else if(queryType == "SFE_TI") {
            return this.sfeTIListGridCustomStore;
        } else if(queryType == "SFE_WO_ROUTE") {
            return this.sfeRouteListGridCustomStore;
        }
    }

    resetCustomtStoreByQueryType (queryType: string): void {
        if(queryType != "SFE_WO") {
            this.sfeListGridCustomStore = null;
        }
        if(queryType != "SFE_TI") {
            this.sfeTIListGridCustomStore = null;
        }
        if(queryType != "SFE_WO_ROUTE") {
            this.sfeRouteListGridCustomStore = null;
        }
    }

    getDataGridBasedOnQueryType(queryType: string): dxDataGrid {
        if(queryType == "SFE_WO") {
            return this.infoWoDataGrid.getGridInstance();
        } else if(queryType == "SFE_TI") {
            return this.infoTiDataGrid.getGridInstance();
        } else if(queryType == "SFE_WO_ROUTE") {
            return this.infoWoRouteGrid.getGridInstance();
        }
    }

    getDataGridComponentBasedOnQueryType(queryType: string): GridComponent {
        if(queryType == "SFE_WO") {
            return this.infoWoDataGrid;
        } else if(queryType == "SFE_TI") {
            return this.infoTiDataGrid;
        } else if(queryType == "SFE_WO_ROUTE") {
            return this.infoWoRouteGrid;
        }
    }

    getGridHelperBasedOnQueryType(queryType: string): GridHelper {
        if(queryType == "SFE_WO") {
            return this.domain.infoWO.gridHelper;
        } else if(queryType == "SFE_TI") {
            return this.domain.infoTI.gridHelper;
        } else if(queryType == "SFE_WO_ROUTE") {
            return this.domain.infoWORoute.gridHelper;
        }
    }

    deselectFilteredOutRows(): void  {
        let dataGrid = this.getDataGridBasedOnQueryType(this.domain.current.queryType);
        if (dataGrid && lodash.size(this.domain.selectedGroupOperationListRows) > 0) {
            let selectedRowsThoseAreFilteredOut = this.domain.selectedGroupOperationListRows.filter(record => (this.domain.current.gridResults.indexOf(record)) == -1);
            if (!lodash.isEmpty(selectedRowsThoseAreFilteredOut)) {
                dataGrid.deselectRows(selectedRowsThoseAreFilteredOut);
            }
        }
    }

    
    executeFromQueryBuilder(params: QueryBuilderQueryType) {
        if (params.showRouteOperations || params.showGroupOp == 'T') {
            this.domain.current.showRouteOperations = true;
            this.domain.setQueryType("SFE_WO_ROUTE");
            this.domain.infoWORoute.gridConfig = this.listGetGridConfig("SFE_WO_ROUTE");
        } else {
            this.domain.current.showRouteOperations = false;
            if (params.queryType == "SFE_WO") {
                this.domain.setQueryType("SFE_WO");
                this.domain.infoWO.gridConfig = this.listGetGridConfig("SFE_WO");
            } else if (params.queryType == "SFE_TI") {
                this.domain.setQueryType("SFE_TI");
            }
        }
        this.setupCustomStoreForQuery(params);
    }

    setupCustomStoreForQuery(params: QueryBuilderQueryType) {
        this.domain.gridStateInfo.listQueryInitiated  = true;
        this.resetCustomtStoreByQueryType(this.domain.current.queryType);
        let dataGrid =  this.getDataGridComponentBasedOnQueryType(this.domain.current.queryType);
        if(this.domain.current.queryType == "SFE_WO") {
            this.sfeListGridCustomStore = dataGrid.setupCustomStoreForQuery(this.domain.getKeyName(), params, (params) => this.executeQuery(params));
        } else if(this.domain.current.queryType == "SFE_TI") {
            this.sfeTIListGridCustomStore = dataGrid.setupCustomStoreForQuery(this.domain.getKeyName(), params, (params) => this.executeQuery(params));
        } else if(this.domain.current.queryType == "SFE_WO_ROUTE") {
            this.sfeRouteListGridCustomStore = dataGrid.setupCustomStoreForQuery(this.domain.getKeyName(), params, (params) => this.executeQuery(params));
        }
    }

    executeQuery(params: QueryBuilderQueryType) {
        this.isExecutingQuery = true;
        let queryType = this.domain.getQueryType();
        this.domain.current.lastQuery = params;
        if (queryType === 'SFE_WO') {
            this.domain.infoWORoute.lastQuery = params;
        } else if (queryType === 'SFE_WO_ROUTE') {
            this.domain.infoWO.lastQuery = params;
        }
        this.domain.current.recordIndex = 0;
        this.setOriginalOperationGridData();

        super.subMenuDisableAll();
        let self = this;
        this.showDataCapture = params.showGroupOp == 'T';
        params.showRouteOperations = (queryType != 'SFE_TI' ? (params.showRouteOperations ? params.showRouteOperations : this.domain.current.showRouteOperations) : false);
        if (params.showRouteOperations) {
            this.domain.current.showRouteOperations = true;
        }
        let dataGrid: dxDataGrid = this.getDataGridBasedOnQueryType(queryType);
        if (params.showGroupOp === 'T' || params.showRouteOperations) {
            this.domain.selectedGroupOperationListRows = [];
            this.domain.showGroupOperationList = true;
            dataGrid.option("selection.mode", "multiple");
        } else {
            this.domain.showGroupOperationList = false;
            dataGrid.option("selection.mode", "single");
        }
        this.queryPromise = firstValueFrom((this.angularDataService[this.domain.current.query](params) as Observable<HttpResponse<any>>).pipe(map(response => response.body)));
        return this.queryResultPromise = this.queryPromise.then(data => {
            if (data.message && !self.isMessageTypeInfo(data.message, data.messageType)) {
                self.messageDialogBoxService.show(self.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                return Promise.resolve({
                    "data": [],
                    "totalCount": 0
                });
            } else {
                self.domain.current.woBatches = data.workOrderBatchs;
                self.domain.current.sfeMaterialAllocationList = data.sfeMaterialAllocationList || [];
                self.populateWoToBatchData();
                self.domain.current.gridData = data.list;
                //this.domain.setCurrentGridResults(data.list);
                self.domain.current.mapSource = new DataSource({
                    "store":    self.domain.current.gridData.slice(),
                    "paginate": false
                });
                let dataGridComp = this.getDataGridComponentBasedOnQueryType(queryType);
                const currentPageIndex = dataGridComp.getGridInstance().pageIndex();
				this.domain.gridStateInfo.pageData.set(currentPageIndex, data.list ? data.list : []);
                dataGridComp.updateSelectedRowIndex(currentPageIndex);
                this.domain.setCurrentGridResults(this.domain.gridStateInfo.pageData.get(currentPageIndex));
                self.domain.current.recordIndex = 0;
                let dataGrid = this.getDataGridBasedOnQueryType(queryType);
                //dataGrid.refresh();
                dataGrid.deselectAll();
                //self.addCustomSegmentInGrid(queryType, data.customDataFields, dataGrid, self);
                this.customDataFields = data.customDataFields;
                if(data.list.length === 0){
                    this.domain.parentScope.clearScreen();
                }
            }
            this.isExecutingQuery = false;

            return Promise.resolve( {
				"data":       data.list ?? [],
				"totalCount": data.totalCount ?? 0
			});
        }).catch(err => {
			this.messageDialogBoxService.show(err, this.enums.MESSAGE_DIALOG_BOX.OK);
			return Promise.resolve({
				"data":       [],
				"totalCount": 0
			});
		});
    }

    startStampClick(row: number): void {
        let self = this;
        let selectedRow: ShopFloorWorkOrderItem = this.domain.current.gridData[row];
        self.performValidationForSelectedRow(selectedRow, true).then(cont => {
            if (cont) {
                let customElementDataDTO: SnCustomElementDataDTO[] = [];
                let startTime = null;
                //Get current db time
                self.shopFloorExecutionService.getCurrentDBTime().subscribe(result => {
                    //Create dto to save
                    startTime = frmtDateToDate(result.currentDate, true);
                    let data: SnCustomElementDataDTO = {};
                    data.elementId = selectedRow.customDataSegments.startTime.timeControlElementId;
                    data.elapsedTime = 0;
                    if (startTime instanceof Date) {
                        data.startTime = dateToFrmtDateDetailsWithMilliSeconds(startTime);
                    }
                    customElementDataDTO.push(data);
                    self.saveCustomElementData(customElementDataDTO, selectedRow).then(resp => {
                        if (resp.success) {
                            //Update the 'Start Time' in sfeList grid row
                            selectedRow.customDataSegments.startTime.elementValue = data.startTime;
                            selectedRow.customDataSegments.elapsedTime.elementValue = 0;
                            //Start incrementing elapsed time every minute
                            let intervalSource = interval(60000);
                            selectedRow.customDataSegments.elapsedTime.timer = intervalSource.subscribe(() =>  {
                                selectedRow.customDataSegments.elapsedTime.elementValue++;
                            });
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

    stopStampClick(row: number): void {
        let self = this;
        let selectedRow = this.domain.current.gridData[row];
        let customElementDataDTO: SnCustomElementDataDTO[]  = [];
        let endTime = null;
        self.performValidationForSelectedRow(selectedRow, true).then(cont => {
            if (cont) {
                //Get current db time
                this.shopFloorExecutionService.getCurrentDBTime().subscribe(result => {
                    //Create dto to save
                    endTime = frmtDateToDate(result.currentDate, true);
                    let data: SnCustomElementDataDTO = {};
                    data.elementId = selectedRow.customDataSegments.endTime.timeControlElementId;
                    data.startTime = selectedRow.customDataSegments.startTime.elementValue;
                    if (endTime instanceof Date) {
                        data.endTime = dateToFrmtDateDetailsWithMilliSeconds(endTime);
                    }
                    //calculate elapsed time
                    let diff: number;
                    // diff = Math.abs(frmtDateToDate(data.startTime, true) - frmtDateToDate(data.endTime, true));
                    data.elapsedTime = Math.floor((diff / 1000) / 60); // In minutes

                    customElementDataDTO.push(data);
                    self.saveCustomElementData(customElementDataDTO, selectedRow).then(resp => {
                        //Update the 'Start Time' in sfeList grid row
                        if (resp.success) {
                            selectedRow.customDataSegments.endTime.elementValue = data.endTime;
                            selectedRow.customDataSegments.elapsedTime.elementValue = data.elapsedTime;
                            //Cancel the interval since we don't need it after clicking on 'Stop'
                            if (selectedRow.customDataSegments.elapsedTime.timer) {
                                selectedRow.customDataSegments.elapsedTime.timer.unsubscribe();
                            }
                        }
                    });
                });
            }
        });
    }

    getSfeMaterialAllocationListByWorkOrder(dataWorkOrder: string): SfeMaterialAllocationDTO[] {
        let matchedItems = [];
        matchedItems = this.domain.current.sfeMaterialAllocationList.filter(item => item.workOrder == dataWorkOrder);
        return matchedItems;
    }

    numberProcess(lval: number, compare: string, rarr: number[]): boolean {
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

    dayRemainProcess(expDate: Date, val: number): boolean {
        let currentDbDate = moment(this.currentDate).startOf('day');
        let expirationDate = moment(frmtDateToDate(expDate)).startOf('day');
        let dayRemain = expirationDate.diff(currentDbDate, 'days');

        if (val == 0) {
            return dayRemain < val;
        } else {
            return dayRemain <= val;
        }
    }

    processFormatCriteria(crit: any, data: any): boolean {
        let arr = crit.criteriaValue;
        switch (crit.columnValue) {
            case "segmentType":
                if (data.customDataSegments) {
                    let obj = arr.find((o) => {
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
            case "handlingLifeExpirationDate":
                if (this.domain.current.sfeMaterialAllocationList && this.domain.current.sfeMaterialAllocationList.length > 0) {
                    for (let i = 0; i < arr.length; i++) {
                        let val = arr[i];
                        if (crit.operationValue == "DAYREMAIN") {
                            if (data.matchedSfeMaterialAllocationList == null) {
                                data.matchedSfeMaterialAllocationList = this.getSfeMaterialAllocationListByWorkOrder(data.workOrder);
                            }
                            let matchedItems = data.matchedSfeMaterialAllocationList.filter(item => {
                                return this.dayRemainProcess(item.handlingLifeExpirationDate, val);
                            });
                            data.matchedSfeMaterialAllocationList = matchedItems;
                            return data.matchedSfeMaterialAllocationList.length > 0;
                        }
                    }
                }
                return false;
            case "workOrderWithOpenNC":
                if (!isNullOrEmptyZeroAsNotNull(data.openNcCount) ) {
                    for (let i = 0; i < arr.length; i++) {
                        let val = arr[i];
                        if (val == "T") {
                            return data.openNcCount > 0;
                        } else if(val == "F") {
                            return data.openNcCount < 1;
                        }
                    }
                }
                return false;
            default:
                return false;
        }
    }

    processFormatGroup(group: any, data: any): boolean {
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

    formatRows(e: RowPreparedEvent<ShopFloorWorkOrderItem>): void {
        if (this.domain.getQueryType() != 'SFE_TI' && e.rowType == 'data') {
            for (let i = 0; i < this.formattingConditions.length; i++) {
                let cf = this.formattingConditions[i];
                if ( cf.enabled == 'T') {
                    e.data.matchedSfeMaterialAllocationList = null;
                    let appliesToRow = this.processFormatGroup(cf.details, e.data);
                    //If condition conflicts with each other than later condition will override previous condition
                    if (appliesToRow && cf.fillColor) {
                        e.rowElement.style.backgroundColor = cf.fillColor;
                        e.rowElement.classList.remove("dx-row-alt");
                    }
                    if (appliesToRow && cf.textColor) {
                        e.rowElement.style.color = cf.textColor;
                    }
                }
            }
        }
    }

    openConditionalFormattingModal(): void {
        this.conditionFormatComponent.openConditionFormat();
    }

    saveCustomElementData(customElementDataDTO: SnCustomElementDataDTO[], row: ShopFloorWorkOrderItem): Promise<any> {
        //Save the data
        let params: CustomElementSaveRequestDto = {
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
        return firstValueFrom(this.sfeListService.saveCustomElementDataForSn(params)).then(resp => {
            let message = resp.message;
            if (message) {
                this.messageDialogBoxService.show(this.getVariMessage(message), MESSAGE_DIALOG_BOX.OK);
                return {};
            } else {
                return resp;
            }
        });
    }

    addCustomSegmentInGrid(queryType: string, customDataFields: Map<String, CustomDataFieldDTO>, dataGrid: dxDataGrid, self: SfeListComponent): void {
        const state = dataGrid.state();
        //Add custom elements as a column
        if (!this.domain.current.intervals) {
            this.domain.current.intervals = [];
        }

        this.domain.current.intervals.forEach(intervalRec =>  {
            intervalRec.unsubscribe();
        });

        this.domain.current.intervals.length = 0;
        if (queryType === 'SFE_WO' || queryType === 'SFE_WO_ROUTE') {
            //Reset the columns because user may has changed value of "Show Route Operations" check box
            if (dataGrid) {
                let columns: TipGridColumn[] =  queryType === 'SFE_WO' ? self.sfeListService.getListGridColumnsWO(self.vari[0]) : self.sfeListService.getListGridColumnsWORoute(self.vari[0]);
                if (this.showDataCapture) {
                    columns = columns.concat(this.sfeListService.getDataCaptureColumn(this.vari[0]));
                }
                dataGrid.option("columns", columns as any);
            }
            //Start incrementing elapsed time every minute
            for (let i = 0; i < self.domain.current.gridData.length; i++) {
                if (self.domain.current.gridData[i].customDataSegments && self.domain.current.gridData[i].customDataSegments.elapsedTime && self.domain.current.gridData[i].customDataSegments.elapsedTime.elementValue && self.domain.current.gridData[i].customDataSegments.startTime.elementValue && !self.domain.current.gridData[i].customDataSegments.endTime.elementValue) {
                    let intervalSource = interval(60000);
                    self.domain.current.gridData[i].customDataSegments.elapsedTime.timer = intervalSource.subscribe(() => {
                        self.domain.current.gridData[i].customDataSegments.elapsedTime.elementValue++;
                    });
                    self.domain.current.intervals.push(self.domain.current.gridData[i].customDataSegments.elapsedTime.timer);
                }
            }

            if (customDataFields) {
                let columns = queryType === 'SFE_WO' ? self.sfeListService.getListGridColumnsWO(self.vari[0]) : self.sfeListService.getListGridColumnsWORoute(self.vari[0]);
                if (this.showDataCapture) {
                    columns = columns.concat(this.sfeListService.getDataCaptureColumn(this.vari[0]));
                }
                //Add columns for custom elements
                for (var key in customDataFields) {
                    let newColumn: TipGridColumn = {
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
                                container[0].innerText = remainingTime < 0 ? "0" : remainingTime + "";
                            }
                        };
                    }
                    columns.push(newColumn);
                }

                let timeDurationControl: TipGridColumn = {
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
                dataGrid.option("columns", columns as any);
                self.domain.current.gridColumns = columns;
            }
            // If we do not restore the grid state, the column order will be lost.
            dataGrid.state(state);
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

    startOperationIfNotStarted(selectedRow: ShopFloorWorkOrderItem): Promise<void> {
        let self = this;
        let gWorkOrderStep: UpdateWorkOrderOperationStepsRequestDTO = {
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
            return firstValueFrom(this.sfeListService.startWorkOrderOperation(gWorkOrderStep)).then(data => {
                self.loadWoOperationsList(self.domain.selectedWorkOrderData);
            });
        }
    }

    refreshData(){
        if (this.domain.current.lastQuery) {
            return this.setupCustomStoreForQuery(this.domain.current.lastQuery);
        }
        // return Promise.resolve({
        //     data: [],
        //     totalCount: 0
        // });
    }

    refreshGrid(): void {
        let dataGrid = this.getDataGridBasedOnQueryType(this.domain.current.queryType); 
        dataGrid.refresh();
        dataGrid.repaint();
    }

    navigateToInstructionTab(rowData: ShopFloorWorkOrderItem): void {
        let params: any = {
            "rowData":   rowData,
            "fromState": this.fromState
        };
        var hasOriginalOperationSteps = lodash.size(this.domain.originalOperationGridData) > 0;
        if (hasOriginalOperationSteps) {
            this.navigateToInstruction(params);
        } else {
            if (!this.domain.operationListModifiedNotApproved || this.domain.operationListModifiedNotApproved.length == 0) {
                super.noRoutingModal();
            }
        }
    }

    navigateToInstruction(params: any): void {
        this.tipSharedService.uiRouter.stateService.go("app.shopfloorexecution.sfeinstructions", params);
    }

    changeSelectedRowList(navigateToPage: boolean, updateSelection: boolean): void {
        let dataGrid =  this.getDataGridBasedOnQueryType(this.domain.current.queryType);
        if (dataGrid && updateSelection) {
            // Use the grid component's selectGridPageRows method for paginated grid selection
            let dataGridComponent = this.getDataGridComponentBasedOnQueryType(this.domain.current.queryType);
            if (dataGridComponent && this.domain.selectedWorkOrderData && this.domain.selectedWorkOrderData.compositeKey) {
                let selectedRowMetaData = [{
                    rowKey: this.domain.selectedWorkOrderData.compositeKey,
                    rowData: this.domain.selectedWorkOrderData,
                    pageIndex: this.domain.gridStateInfo.currentPageIndex,
                    rowIndex: this.domain.current.recordIndex
                }];
                dataGridComponent.selectGridPageRows(selectedRowMetaData, false, navigateToPage, true);
                
                // Scroll viewport to show the selected row
                GridHelper.scrollToSelectedListRowStandard(dataGrid, this.domain.selectedWorkOrderData.compositeKey);
            }
        }

        if (this.getQuickQueryEntry() && (this.domain.current.gridData.length == 1 || navigateToPage)) {
            this.setQuickQueryEntry(false);
            this.navigateToInstructionTab(this.sfeRowData);
        }
        this.setQuickQueryEntry(false);
    }

    populateWoToBatchData(): void {
        this.domain.workOrderHasBatch = new Map();
        this.domain.completeGroupListingData = [];
        if (this.domain.current.woBatches) {
            this.concatWoToBatchData(this.domain.current.woBatches);
        }
    }

    formatConditionsUpdated(e: ConditionFormatEvent) {
        this.formattingConditions = e.conditionList;
        let dataGrid = this.getDataGridBasedOnQueryType(this.domain.current.queryType);
        dataGrid.refresh();
    }

    onQueryPopUpReady(val: TipBooleanType[]) {
        let runDefault: TipBooleanType = 'F';
        //TODO
        if (this.domain.current.gridData.length > 0) {
            this.domain.sfSessionVarsPromise.then(() => {
                this.domain.clockStatePromise.then(() => {
                    this.domain.setQueryType("SFE_WO");
                    let queryParams: SfeDefaultQueryType = {
                        queryType: "SFE_WO",
                        doRun: runDefault
                    }
                    this.sfeQueryBuilderComponet.defaultSFEQueryPopup(queryParams);
                });
            });
        } else {
            this.domain.sfSessionVarsPromise.then(() => {
                this.domain.clockStatePromise.then(() => {
                    let clock = this.domain.sfeClockState;
                    if (clock && clock.transactType === "O") {
                        runDefault = 'T';
                        // override queryType pref if default query or machine query
                        if (val[0] == 'T') {
                            this.domain.setQueryType("SFE_WO");
                        }
                        if (val[2] == 'T' || val[1] == 'T') {
                            this.domain.setQueryType("SFE_TI");
                        }
                        if (val[2] == 'F' && val[1] == 'F') {
                            this.domain.setQueryType("SFE_WO");
                        }
                    } else if (clock && clock.transactType === "I") {
                        // Run query to get work order info and operation info and nav to instructions
                        //TODO
                        this.gotoClockedInTask();
                    } else {
                        runDefault = 'T';
                        // override queryType pref if default query or machine query
                        if (val[0] == 'T') {
                            this.domain.setQueryType("SFE_WO");
                        }
                        if (val[2] == 'T' || val[1] == 'T') {
                            this.domain.setQueryType("SFE_TI");
                        }
                        if (val[2] == 'F' && val[1] == 'F') {
                            this.domain.setQueryType("SFE_WO");
                        }
                    }
                    let queryParams: SfeDefaultQueryType = {
                        queryType: this.domain.getQueryType(),
                        doRun: runDefault
                    }
                    this.sfeQueryBuilderComponet.defaultSFEQueryPopup(queryParams);
                });
            });
        }
        if (this.domain.reloadExistingGridData) {
            this.domain.reloadExistingGridData = false;
            if (!lodash.isEmpty(this.domain.current.lastQuery)) {
                this.setupCustomStoreForQuery(this.domain.current.lastQuery);
            }
        }
    }

    deselectDuplicateRows(e: SelectionChangedEvent<ShopFloorWorkOrderItem, ShopFloorWorkOrderItem>): void {
        let duplicateRows: ShopFloorWorkOrderItem[] = [];
        e.selectedRowKeys.forEach((item1, index1) => {
            let duplicateRow: ShopFloorWorkOrderItem = e.selectedRowKeys.find((item2, index2) => 
                index1 < index2 && item1.workOrder == item2.workOrder && item1.gworkOrderOperStepsPk == item2.gworkOrderOperStepsPk);
            if (duplicateRow) {
                duplicateRows.push(item1);
            }
        });
        if (lodash.size(duplicateRows)) {
            e.component.deselectRows(duplicateRows);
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
