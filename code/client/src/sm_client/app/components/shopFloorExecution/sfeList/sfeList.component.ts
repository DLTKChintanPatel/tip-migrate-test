import { AfterViewInit, ChangeDetectionStrategy, Component, OnDestroy, OnInit, signal, viewChild } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { ShopFloorExecutionDomain } from "../shopFloorExecution.domain";
import { ShopFloorExecutionService } from "../shopFloorExecution.service";
import { ShopFloorExecutionCommonController } from "../shopFloorExecutionCommon.controller";
import { SfeListService } from "./sfeList.service";
import lodash from 'lodash';
import { ConditionFormatEvent, ConditionalFormatItem } from "src/sm_client/app/components/tipBasicComponents/tip-condition-format/tip-condition-format.types";
import { TipBooleanType } from "src/sm_client/app/types/tipBasicTypes";
import { SfeQueryBuilderComponent } from "src/sm_client/app/components/tipBasicComponents/sfe-query-builder/sfe-query-builder.component";
import { QueryConditionType, QueryDetailsType, SfeDefaultQueryType } from "src/sm_client/app/components/tipBasicComponents/sfe-query-builder/sfe-query-builder.types";
import { GridComponent } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { TipConditionFormatComponent } from "src/sm_client/app/components/tipBasicComponents/tip-condition-format/tip-condition-format.component";
import { GridHelper } from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import moment from 'moment';
import { ModuleSetupRequestDTO } from "src/sm_client/app/common/dataservice/dto/moduleSetupRequestDTO.model";
import dxDataGrid, { DataType, RowPreparedEvent } from "devextreme/ui/data_grid";
import { ShopFloorWorkOrderItem } from "../shopFloorExecution.types";
import { TipGridColumn, TipGridConfig, TipGridConfigPreparationParams } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { firstValueFrom } from "src/sm_client/app/utils/observableUtils";
import { map } from "rxjs/operators";
import { HttpResponse } from "@angular/common/http";
import { interval, Observable } from "rxjs";
import { MESSAGE_DIALOG_BOX } from "src/sm_client/app/components/common/enums-angular";
import { calculateTimeDifferenceInMinute, dateToFrmtDateDetailsWithMilliSeconds, frmtDateToDate } from "src/sm_client/app/utils/dateUtils";
import { SnCustomElementDataDTO } from "src/sm_client/app/common/dataservice/dto/snCustomElementDataDTO.model";
import { SfeMaterialAllocationDTO } from "src/sm_client/app/common/dataservice/dto/sfeMaterialAllocationDTO.model";
import { CustomElementSaveRequestDto } from "src/sm_client/app/common/dataservice/dto/customElementSaveRequestDto.model";
import { CustomDataFieldDTO } from "src/sm_client/app/common/dataservice/dto/customDataFieldDTO.model";
import { UpdateWorkOrderOperationStepsRequestDTO } from "src/sm_client/app/common/dataservice/dto/updateWorkOrderOperationStepsRequestDTO.model";
import { isNullOrEmptyZeroAsNotNull, isObjectNullOrEmpty, objectIsEmpty } from "src/sm_client/app/utils/objectUtils";
import CustomStore from "devextreme/data/custom_store";
import { QueryBuilderQueryType } from "../../tipBasicComponents/query-builder/query-builder.types";
import { ColumnMappingUtil } from "../../tipBasicComponents/grid/columnMappingUtil.util";
import { LoadResultObject } from "devextreme/common/data/custom-store";
import { SFETraceableItemListResponseDTO } from "src/sm_client/app/common/dataservice/dto/sFETraceableItemListResponseDTO.model";
import { SFEWorkOrderListResponseDTO } from "src/sm_client/app/common/dataservice/dto/sFEWorkOrderListResponseDTO.model";
import { SfeWorkOrderDTO } from "src/sm_client/app/common/dataservice/dto/sfeWorkOrderDTO.model";
import { SfeClock } from "src/sm_client/app/common/dataservice/domain/sfeClock.model";

@Component({
    selector: "sfe-list",
    templateUrl: "./sfeList.html",
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        GridComponent,
        FormsModule,
        SfeQueryBuilderComponent,
        TipConditionFormatComponent
    ],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class SfeListComponent extends ShopFloorExecutionCommonController implements OnInit, OnDestroy, AfterViewInit {

    // Internal properties - keep as properties
    fromState: string;
    formattingConditions: ConditionalFormatItem[];
    stateParams: any;
    currentDate: Date;
    sfeRowData: ShopFloorWorkOrderItem;
    customDataFields: { [key: string]: CustomDataFieldDTO };
    sfeClockState: SfeClock;

    // CustomStore signals - passed to grids
    sfeListGridCustomStore = signal<CustomStore | null>(null);
    sfeTIListGridCustomStore = signal<CustomStore | null>(null);
    sfeRouteListGridCustomStore = signal<CustomStore | null>(null);

    // ViewChild as signals
    sfeQueryBuilderComponet = viewChild<SfeQueryBuilderComponent>(SfeQueryBuilderComponent);
    infoWoDataGrid = viewChild<GridComponent>('infoWoGrid');
    infoTiDataGrid = viewChild<GridComponent>('infoTiGrid');
    infoWoRouteGrid = viewChild<GridComponent>('infoWoRouteGrid');
    conditionFormatComponent = viewChild<TipConditionFormatComponent>(TipConditionFormatComponent);

    constructor(public sfeListService: SfeListService, public domain: ShopFloorExecutionDomain, public tipSharedService: TipSharedService, public shopFloorExecutionService: ShopFloorExecutionService, router: Router) {
        super("sfeList", domain, tipSharedService, shopFloorExecutionService, tipSharedService.navigationService, router);
    }

    ngOnInit(): void {
        super.onInit();
        this.hideSideBar();
        this.fromState = this.tipSharedService.stateInfoService.getPreviousState();
        this.formattingConditions = [];
        this.hideFirstPane();
        super.disableSubMenu();

        this.domain.tab = 'LST';
        this.domain.listQuery = {
            "loadFunction":    this.setupCustomStoreForQuery.bind(this),
            "refreshFunction": this.refreshData.bind(this),
            "context":         this
        };
        this.domain.fullScreenDisable = true;
        this.domain.stepsToDisable = [];
        this.domain.stepsToColorGroups = [];
        this.domain.gridStateInfo.listQueryInitiated  = false;

        this.stateParams = this.stateParams = this.tipSharedService.navigationService.getCurrentParams();
        super.subMenuDisableAll();

        this.subscribeToEventQueueService(this.domain, 'GROUP_MANAGEMENT_MODAL_CLOSED', () => {
            this.refreshData();
        });

        super.activate();

        this.getListCurrentDate();
    }

    ngOnDestroy(): void {
        // MEMORY LEAK FIX: Clean up interval timers to prevent memory leaks
        // Without this cleanup, these continue running in the background even after
        // navigating away from this component, causing progressive browser slowdown
        this.cleanupIntervals();

        if (this.domain.gridStateInfo.selectedHeaderRowIndex != null) {
			this.domain.gridStateInfo.shouldUpdateSelectionOnNextLoad = true;
		}

        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.initializeGridHelper();
        if (isObjectNullOrEmpty(this.lang())) {
            this.subscribeToEventQueueService(this.tipSharedService.appDomain, 'LANGUAGE_READY', () => {
                this.setGridConfig();
            });
        } else {
            this.setGridConfig();
        }
        const conditionFormat = this.conditionFormatComponent();
        if (conditionFormat) {
            conditionFormat.setupConditionFormat();
        }
        if (this.stateParams.data) {
            // Bug 2677585: await sfSessionVarsPromise/clockStatePromise so domain.QEChoice
            // is populated before qeQueryBegin runs (matches 101911 onQueryPopUpReady gating).
            Promise.all([this.domain.sfSessionVarsPromise, this.domain.clockStatePromise]).then(() => {
                const params = this.stateParams.data.params;
                // Bug 2680598: dashboard nav with pre-built conditions bypasses
                // qeQueryBegin (its param spread caused server rejection) and populates the top QE box.
                if (params.queryType && params.conditions && !params.QEChoice) {
                    if (params.qeBoxChoice) {
                        this.domain.QEChoice = params.qeBoxChoice;
                    }
                    if (params.qeBoxValue && this.domain.parentScope?.QEValue) {
                        this.domain.parentScope.QEValue.set(params.qeBoxValue);
                    }
                    this.setupCustomStoreForQuery(params);
                    return;
                }
                this.domain.QEChoice = (params.QEChoice && params.QEChoice != "NO_COND") ? params.QEChoice : this.domain.QEChoice;
                this.qeQueryBegin(true, params);
            });
        }
    }

    cleanupIntervals() {
        if (this.domain.current?.intervals) {
            // Unsubscribe from each interval timer to stop background processing
            for (const intervalTimer of this.domain.current.intervals) {
                intervalTimer?.unsubscribe();
            }
            // Update intervals array via signal to maintain reactivity
            this.domain.updateCurrentInfo(info => {
                info.intervals = [];
                return info;
            });
        } else if (this.domain.current) {
            // Initialize intervals array via signal
            this.domain.updateCurrentInfo(info => {
                info.intervals = [];
                return info;
            });
        }
    }

    initializeGridHelper(): void {
        const infoWoGrid = this.infoWoDataGrid();
        const infoTiGrid = this.infoTiDataGrid();
        const infoWoRouteGridRef = this.infoWoRouteGrid();

        if (infoWoGrid) {
            this.domain.infoWO.update(info => {
                info.gridHelper = new GridHelper(this.tipSharedService.angularDataService, info.gridContainer, info.genericName, infoWoGrid.getGridInstance());
                return info;
            });
        }
        if (infoTiGrid) {
            this.domain.infoTI.update(info => {
                info.gridHelper = new GridHelper(this.tipSharedService.angularDataService, info.gridContainer, info.genericName, infoTiGrid.getGridInstance());
                return info;
            });
        }
        if (infoWoRouteGridRef) {
            this.domain.infoWORoute.update(info => {
                info.gridHelper = new GridHelper(this.tipSharedService.angularDataService, info.gridContainer, info.genericName, infoWoRouteGridRef.getGridInstance());
                return info;
            });
        }
    }

    setGridConfig(): void {
        let origQueryType = this.domain.getQueryType();
        this.domain.setQueryType("SFE_WO");
        this.domain.infoWO.update(info => ({ ...info, gridConfig: this.listGetGridConfig("SFE_WO") }));
        this.domain.setQueryType("SFE_TI");
        this.domain.infoTI.update(info => ({ ...info, gridConfig: this.listGetGridConfig("SFE_TI") }));
        this.domain.setQueryType("SFE_WO_ROUTE");
        this.domain.infoWORoute.update(info => ({ ...info, gridConfig: this.listGetGridConfig("SFE_WO_ROUTE") }));
        this.domain.setQueryType(origQueryType);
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

    listGetGridConfig(queryType): TipGridConfig<ShopFloorWorkOrderItem> {
        let dataGrid =  this.getDataGridComponentBasedOnQueryType(queryType);
        let gridConfig: TipGridConfig<ShopFloorWorkOrderItem> = dataGrid.getDefaultGridConfigWithPagination(this.prepareGetGridConfigParams(queryType));
        if (queryType === 'SFE_TI') {
            gridConfig.columns = this.sfeListService.getListGridColumnsTI(this.lang());
        } else if (queryType == 'SFE_WO_ROUTE') {
            // Bug 2641233: include persisted custom data segment columns so they remain visible on return to List tab.
            gridConfig.columns = this.buildWORouteGridColumns();
        } else {
            gridConfig.columns = this.sfeListService.getListGridColumnsWO(this.lang());
        }

        let gridHelper: GridHelper = this.getGridHelperBasedOnQueryType(queryType);

        gridConfig.toolbar = gridHelper.getToolBarConfig(gridConfig.columns);
        if ( this.domain.getQueryType() != "SFE_TI") {
            gridConfig.toolbar.items.unshift(GridHelper.getConditionFormatConfig(this.lang(), 
                this.openConditionalFormattingModal.bind(this), e => this.getTcmImSetup(e)
            ));
            gridConfig.toolbar.items.unshift(GridHelper.getSfeShowRouteOperationCheckboxConfig(this.lang(), 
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

        let restoreHandled = false;
        gridConfig.onContentReady = ((original) => (e) => {
            original(e);
            const gs = this.domain.gridStateInfo;
            const gridComponent = this.getDataGridComponentBasedOnQueryType(queryType);
            // Restore selection on return from operations; retry once if selectionOnGoing was blocking.
            if (!restoreHandled && queryType === this.domain.current.queryType && e.component.totalCount() > 0 && gs.selectedHeaderRow && gs.shouldUpdateSelectionOnNextLoad != null) {
                restoreHandled = true;
                if (gridComponent?.selectionOnGoing) {
                    gridComponent.selectionOnGoing = false;
                    original(e);
                }
            } else if (restoreHandled && queryType === this.domain.current.queryType && e.component.totalCount() > 0 && gs.selectedHeaderRow) {
                // Clear restore flags once selection is confirmed on the correct page.
                if (e.component.pageIndex() === gs.selectedHeaderRow.pageIndex && this.getDataGridBasedOnQueryType(queryType)?.getSelectedRowKeys()?.length > 0) {
                    gs.shouldUpdateSelectionOnNextLoad = false;
                    gs.listQueryInitiated = false;
                }
            }
        })(gridConfig.onContentReady);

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

    prepareGetGridConfigParams(queryType: string): TipGridConfigPreparationParams {
        return {
            "isListGrid": true,
            "dataSource": this.getCustomtStoreByQueryType(queryType),
            "gridContainer": this.getGridContainerBasedOnQueryType(queryType),
            "gridHelper": this.getGridHelperBasedOnQueryType(queryType),
            "performTaskAfterQueryFunc": () => this.addCustomSegmentInGrid(queryType),
            "onHeaderSelectionChangedFunc": (data, navigateToRecord) => this.listGridSelect(data, navigateToRecord),
            "isMultiSelect": queryType != 'SFE_TI'
        } as TipGridConfigPreparationParams;
    }

    listGridSelect(rowData: ShopFloorWorkOrderItem, navigateToPage: boolean): void {
        this.setSelectedWorkOrderData(rowData, true).then(() => {
            const dataGrid = this.getDataGridBasedOnQueryType(this.domain.current.queryType);
            GridHelper.scrollToSelectedListRowStandard(dataGrid, rowData[this.domain.getKeyName()]);
            if ((this.getQuickQueryEntry() && this.domain.current.gridData.length == 1) || navigateToPage) {
                this.setQuickQueryEntry(false);
                this.navigateToInstructionTab(rowData);
            } else if (this.sfeClockState && this.domain.originalOperationGridData()?.length > 0) {
                const matchedOpStep = this.domain.originalOperationGridData().find(opData => 
                    opData.operationCode === this.sfeClockState.operationCode 
                    && opData.stepOrder === this.sfeClockState.stepOrder 
                    && opData.stepOrderSub == this.sfeClockState.stepOrderSub)
                if (matchedOpStep) {
                    super.setCurrentOperation(matchedOpStep);
                    this.navigateToInstructionTab(rowData);
                }
            }
            this.setQuickQueryEntry(false);
            this.sfeClockState = null;
        });
    }

    navigateToInstructionTab(rowData: ShopFloorWorkOrderItem): void {
        let params: any = {
            "fromState": this.fromState
        };
        const hasOriginalOperationSteps = this.domain.getQueryType() === 'SFE_WO_ROUTE'
            || lodash.size(this.domain.originalOperationGridData()) > 0;
        if (hasOriginalOperationSteps) {
            this.tipSharedService.navigationService.navigate(['/app/shopfloorexecution/sfeinstructions'], params);
        } else if (!this.domain.operationListModifiedNotApproved?.length) {
            super.noRoutingModal();
        }
    }

    showRouteOperationCheckBoxOnValueChangedFunction(data: any): void {
        // Update showRouteOperations via signal to maintain reactivity
        this.domain.updateCurrentInfo(info => {
            info.showRouteOperations = data.value;
            if (info.lastQuery) {
                info.lastQuery.showRouteOperations = data.value;
            }
            return info;
        });
        const queryBuilder = this.sfeQueryBuilderComponet();
        if (queryBuilder && !data.value) {
            queryBuilder.showRouteOperations.set('F');
        }
        if (data.value) {
            this.domain.setQueryType("SFE_WO_ROUTE");
            this.domain.infoWORoute.update(info => ({ ...info, gridConfig: this.listGetGridConfig("SFE_WO_ROUTE") }));
        } else {
            this.domain.setQueryType("SFE_WO");
            this.domain.infoWO.update(info => ({ ...info, gridConfig: this.listGetGridConfig("SFE_WO") }));
        }
        this.saveSessionVars();
        this.refreshData();
    }

    getGridContainerBasedOnQueryType(queryType: string): string {
        if(queryType == "SFE_WO") {
            return this.domain.infoWO().gridContainer;
        } else if(queryType == "SFE_TI") {
            return this.domain.infoTI().gridContainer;
        } else if(queryType == "SFE_WO_ROUTE") {
            return this.domain.infoWORoute().gridContainer;
        }
    }

    getCustomtStoreByQueryType (queryType: string): CustomStore | null {
        if(queryType == "SFE_WO") {
            return this.sfeListGridCustomStore();
        } else if(queryType == "SFE_TI") {
            return this.sfeTIListGridCustomStore();
        } else if(queryType == "SFE_WO_ROUTE") {
            return this.sfeRouteListGridCustomStore();
        }
    }

    resetCustomtStoreByQueryType (queryType: string): void {
        if(queryType != "SFE_WO") {
            this.sfeListGridCustomStore.set(null);
        }
        if(queryType != "SFE_TI") {
            this.sfeTIListGridCustomStore.set(null);
        }
        if(queryType != "SFE_WO_ROUTE") {
            this.sfeRouteListGridCustomStore.set(null);
        }
    }

    getDataGridBasedOnQueryType(queryType: string): dxDataGrid | undefined {
        if(queryType == "SFE_WO") {
            return this.infoWoDataGrid()?.getGridInstance();
        } else if(queryType == "SFE_TI") {
            return this.infoTiDataGrid()?.getGridInstance();
        } else if(queryType == "SFE_WO_ROUTE") {
            return this.infoWoRouteGrid()?.getGridInstance();
        }
    }

    getDataGridComponentBasedOnQueryType(queryType: string): GridComponent | undefined {
        if(queryType == "SFE_WO") {
            return this.infoWoDataGrid();
        } else if(queryType == "SFE_TI") {
            return this.infoTiDataGrid();
        } else if(queryType == "SFE_WO_ROUTE") {
            return this.infoWoRouteGrid();
        }
    }

    getGridHelperBasedOnQueryType(queryType: string): GridHelper {
        if(queryType == "SFE_WO") {
            return this.domain.infoWO().gridHelper;
        } else if(queryType == "SFE_TI") {
            return this.domain.infoTI().gridHelper;
        } else if(queryType == "SFE_WO_ROUTE") {
            return this.domain.infoWORoute().gridHelper;
        }
    }

    private updateGridConfigForCurrentQueryType(): void {
        const currentQueryType = this.domain.getQueryType();
        switch (currentQueryType) {
            case 'SFE_WO':
                this.domain.infoWO.update(info => ({ ...info, gridConfig: this.listGetGridConfig("SFE_WO") }));
                break;
            case 'SFE_WO_ROUTE':
                this.domain.infoWORoute.update(info => ({ ...info, gridConfig: this.listGetGridConfig("SFE_WO_ROUTE") }));
                break;
            case 'SFE_TI':
                this.domain.infoTI.update(info => ({ ...info, gridConfig: this.listGetGridConfig("SFE_TI") }));
                break;
        }
    }

    setupCustomStoreForQuery(params: QueryBuilderQueryType, fromDashboard = false): void {
        if (fromDashboard) {
            this.domain.setQueryType("SFE_WO_ROUTE");
        } else {
            params.showRouteOperations = params.showRouteOperations || this.domain.current.showRouteOperations;

            // Sync queryType with showRouteOperations state
            const currentQueryType = this.domain.getQueryType();
            if (params.showRouteOperations && currentQueryType !== 'SFE_WO_ROUTE') {
                this.domain.setQueryType("SFE_WO_ROUTE");
            } else if (!params.showRouteOperations && currentQueryType === 'SFE_WO_ROUTE') {
                this.domain.setQueryType("SFE_WO");
            }
        }
        this.updateGridConfigForCurrentQueryType();
        this.domain.gridStateInfo.listQueryInitiated = true;
        this.resetCustomtStoreByQueryType(this.domain.current.queryType);
        const dataGrid = this.getDataGridComponentBasedOnQueryType(this.domain.current.queryType);
        if(dataGrid && this.domain.current.queryType == "SFE_WO") {
            this.sfeListGridCustomStore.set(dataGrid.setupCustomStoreForQuery(this.domain.getKeyName(), params, (params) => this.executeQuery(params)));
        } else if(dataGrid && this.domain.current.queryType == "SFE_TI") {
            this.sfeTIListGridCustomStore.set(dataGrid.setupCustomStoreForQuery(this.domain.getKeyName(), params, (params) => this.executeQuery(params)));
        } else if(dataGrid && this.domain.current.queryType == "SFE_WO_ROUTE") {
            this.sfeRouteListGridCustomStore.set(dataGrid.setupCustomStoreForQuery(this.domain.getKeyName(), params, (params) => this.executeQuery(params)));
        }
    }
        
    async executeQuery(params: QueryBuilderQueryType): Promise<LoadResultObject> {
        try {
            if (!objectIsEmpty(this.customDataFields)) {
                params.customDataFields = this.customDataFields;
            }
            const queryType = this.domain.getQueryType();
            params.showRouteOperations = queryType == 'SFE_TI'
                                        ? false
                                        : (params.showRouteOperations ?? this.domain.current.showRouteOperations);

            // Save lastQuery to the current signal using updateCurrentInfo helper
            // This ensures the query persists even when setQueryType() reassigns domain.current
            this.domain.updateCurrentInfo(info => ({
                ...info,
                lastQuery: params
            }));

            // Also save to the alternate query type signal for SFE_WO <-> SFE_WO_ROUTE switching
            if (queryType === 'SFE_WO') {
                this.domain.infoWORoute.update(info => ({ ...info, lastQuery: params }));
            } else if (queryType === 'SFE_WO_ROUTE') {
                this.domain.infoWO.update(info => ({ ...info, lastQuery: params }));
            }
            this.setOriginalOperationGridData();
            super.subMenuDisableAll();
            if (params.showRouteOperations) {
                // Update showRouteOperations via signal to maintain reactivity
                this.domain.updateCurrentInfo(info => {
                    info.showRouteOperations = true;
                    return info;
                });
            }

            const dataGrid = this.getDataGridBasedOnQueryType(queryType);
            if (dataGrid) {
                if (params.showGroupOp === 'T' || params.showRouteOperations) {
                    this.domain.showGroupOperationList = true;
                    dataGrid.option("selection.mode", "multiple");
                } else {
                    this.domain.showGroupOperationList = false;
                    dataGrid.option("selection.mode", "single");
                }
            }

            const gridSelectedKeys = dataGrid?.getSelectedRowKeys() ?? [];
            const gs = this.domain.gridStateInfo;
            // Ensure first-row selection on fresh query; skip in multi-select mode unless rows were previously selected.
            if (!gs.shouldUpdateSelectionOnNextLoad && gridSelectedKeys.length === 0 && (dataGrid?.option("selection.mode") !== "multiple" || gs.allSelectedRows?.length > 0 || this.getQuickQueryEntry())) {
                gs.listQueryInitiated = true;
            }
            const response$ = this.angularDataService[this.domain.current.query](params) as Observable<HttpResponse<SFEWorkOrderListResponseDTO & SFETraceableItemListResponseDTO>>;
            const data = await firstValueFrom(response$.pipe(map(res => res.body)));
            const gridData = data.list ?? [];
            // Bug 2641233: highlight the just-saved batch row by its real dynamicKey on reload.
            if (queryType === 'SFE_WO_ROUTE' && !params.exportingData && this.domain.pendingHighlightRowKey) {
                this.applyPendingBatchHighlight(gridData as ShopFloorWorkOrderItem[]);
            }
            if (data.message && !this.isMessageTypeInfo(data.message, data.messageType)) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
            } else if (!params.exportingData) {
                // Update all properties via signal to maintain reactivity
                this.domain.updateCurrentInfo(info => {
                    info.gridData = gridData;
                    info.woBatches = data.workOrderBatchs;
                    info.sfeMaterialAllocationList = data.sfeMaterialAllocationList || [];
                    return info;
                });
                this.populateWoToBatchData();
                if (this.getQuickQueryEntry() && gridData.length === 0) {
                    this.setQuickQueryEntry(false);
                    (this.domain.parentScope as any)?.clearScreen?.();
                }

                const previousCustomDataKeys = new Set(Object.keys(this.customDataFields || {}));
                this.customDataFields = data.customDataFields;
                // Bug 2641233: persist route custom fields so segment columns can be rebuilt on return to List tab.
                if (queryType === 'SFE_WO_ROUTE') {
                    this.domain.routeCustomDataFields = data.customDataFields;
                }

                const nowHasCustomDataFields = !objectIsEmpty(this.customDataFields);
                // Fire addCustomSegmentInGrid whenever new column keys appear in customDataFields,
                // not just on the empty→non-empty transition. This ensures recordAsset columns
                // (whose keys are added by populateCustomDataSegments after first save, e.g.
                // "5_Record_Asset_Family") are added to the grid even when other columns were
                // already present from a prior query.
                const hasNewCustomDataKeys = Object.keys(this.customDataFields || {}).some(k => !previousCustomDataKeys.has(k));
                if (hasNewCustomDataKeys && nowHasCustomDataFields && queryType === 'SFE_WO_ROUTE') {
                    setTimeout(() => {
                        this.addCustomSegmentInGrid(queryType);
                    }, 100);
                }
            }

            // Bug 2593713: Only focus barcode input on explicit user queries, not on sort/filter reloads.
            if (this.domain.gridStateInfo.listQueryInitiated) {
                this.focusElementById("barCodeInput");
            }
            return {
                "data": gridData ,
                "totalCount": data.totalCount ?? 0
            };
        } catch (err) {
            this.messageDialogBoxService.show(err, MESSAGE_DIALOG_BOX.OK);
            return {
                "data": [],
                "totalCount": 0
            };
        };
    }

    populateWoToBatchData(): void {
        this.domain.workOrderHasBatch = new Map();
        this.domain.completeGroupListingData = [];
        if (this.domain.current.woBatches) {
            this.concatWoToBatchData(this.domain.current.woBatches);
        }
    }

    addCustomSegmentInGrid(queryType: string): void {
        this.cleanupIntervals();

        const currentQueryType = this.domain.getQueryType();
        if (currentQueryType != 'SFE_WO_ROUTE' || objectIsEmpty(this.customDataFields)) {
            return;
        }
        // Use currentQueryType to get the correct grid instance
        const dataGrid = this.getDataGridBasedOnQueryType(currentQueryType);
        if (dataGrid.getSelectedRowKeys().length > 0) {return;}
        const state = dataGrid.state();

        //Start incrementing elapsed time every minute
        for (const element of this.domain.current.gridData) {
            if (element.customDataSegments?.elapsedTime
                && element.customDataSegments.startTime?.elementValue
                && !element.customDataSegments.endTime?.elementValue) {
                let intervalSource = interval(60000);
                element.customDataSegments.elapsedTime.timer = intervalSource.subscribe(() => {
                    element.customDataSegments.elapsedTime.elementValue++;
                });
                // Update intervals array via signal to maintain reactivity
                this.domain.updateCurrentInfo(info => {
                    if (!info.intervals) {
                        info.intervals = [];
                    }
                    info.intervals.push(element.customDataSegments.elapsedTime.timer);
                    return info;
                });
            }
        }

        //Update the column in grid
        dataGrid.option("columns", this.buildWORouteGridColumns() as any);

        // If we do not restore the grid state, the column order will be lost.
        dataGrid.state(state);
    }

    // Bug 2641233: SFE_WO_ROUTE list columns = base + custom segment columns, using live or domain-persisted custom fields.
    buildWORouteGridColumns(): TipGridColumn[] {
        const columns = this.sfeListService.getListGridColumnsWORoute(this.lang());
        const fields = !objectIsEmpty(this.customDataFields) ? this.customDataFields : this.domain.routeCustomDataFields;
        if (objectIsEmpty(fields)) {
            return columns;
        }
        for (const [key, fieldData] of Object.entries(fields)) {
            const dataField = 'customDataSegments.' + fieldData.elementId + '.elementValue';
            const newColumn: TipGridColumn = {
                alignment: 'center',
                dataField: dataField,
                caption:   fieldData.displayName,
                name:      key,
                dataType:  fieldData.dataType as DataType,
            };

            if (fieldData.dataType == 'boolean') {
                newColumn.calculateCellValue = (data) => {
                    return data.dataField == 'T' || data.dataField === true;
                }
            }

            if (key == 'timeDuration') {
                columns.push(this.sfeListService.getTimeDurationControlColumn(this));
            }

            columns.push(newColumn);
            ColumnMappingUtil.setMapping(dataField, {name: key, type: fieldData.dataType});
        }
        return columns;
    }

    startStampClick(selectedRow: SfeWorkOrderDTO): void {
        this.performValidationForSelectedRow(selectedRow, true).then(cont => {
            if (cont) {
                let customElementDataDTO: SnCustomElementDataDTO[] = [];
                let startTime = null;
                //Get current db time
                this.shopFloorExecutionService.getCurrentDBTime().subscribe(result => {
                    //Create dto to save
                    startTime = frmtDateToDate(result.currentDate, true);
                    let data: SnCustomElementDataDTO = {};
                    data.elementId = selectedRow.customDataSegments.startTime.timeControlElementId;
                    data.elapsedTime = 0;
                    if (startTime instanceof Date) {
                        data.startTime = dateToFrmtDateDetailsWithMilliSeconds(startTime);
                    }
                    customElementDataDTO.push(data);
                    this.saveCustomElementData(customElementDataDTO, selectedRow).then(resp => {
                        if (resp.success) {
                            //Update the 'Start Time' in sfeList grid row
                            selectedRow.customDataSegments.startTime.elementValue = data.startTime;
                            selectedRow.customDataSegments.elapsedTime.elementValue = 0;
                            //Start incrementing elapsed time every minute
                            let intervalSource = interval(60000);
                            selectedRow.customDataSegments.elapsedTime.timer = intervalSource.subscribe(() =>  {
                                selectedRow.customDataSegments.elapsedTime.elementValue++;
                            });
                            // Update intervals array via signal to maintain reactivity
                            this.domain.updateCurrentInfo(info => {
                                if (!info.intervals) {
                                    info.intervals = [];
                                }
                                info.intervals.push(selectedRow.customDataSegments.elapsedTime.timer);
                                return info;
                            });
                            this.startOperationIfNotStarted(selectedRow).then(response => {
                                selectedRow.operationStatus = 'S';
                            });
                        }
                    });
                });
            }
        });
    }

    stopStampClick(selectedRow: SfeWorkOrderDTO): void {
        let customElementDataDTO: SnCustomElementDataDTO[]  = [];
        let endTime = null;
        this.performValidationForSelectedRow(selectedRow, true).then(cont => {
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
                    data.elapsedTime = calculateTimeDifferenceInMinute(data.startTime, data.endTime);

                    customElementDataDTO.push(data);
                    this.saveCustomElementData(customElementDataDTO, selectedRow).then(resp => {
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
            "moduleRev":          row.opcodeRevision,
            "batchNumber":        row.batchNumber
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

    startOperationIfNotStarted(selectedRow: ShopFloorWorkOrderItem): Promise<void> {
        let gWorkOrderStep: UpdateWorkOrderOperationStepsRequestDTO = {
            "workOrder":          selectedRow.workOrder,
            "operationStatus":    selectedRow.operationStatus,
            "whoModifiedStep":    this.userData.loginId,
            "stepOrder":          selectedRow.stepOrder ? selectedRow.stepOrder : 0,
            "stepOrderSub":       selectedRow.stepOrderSub ? selectedRow.stepOrderSub : 0,
            "businessUnit":       this.userData.businessUnit,
            "auditTrailRevision": selectedRow.auditTrailRevision ? selectedRow.auditTrailRevision : 0,
            "mfgQty":             null,
            "partNumber":         selectedRow.partNumber
        };
        if (selectedRow.operationStatus === 'W') {
            return firstValueFrom(this.sfeListService.startWorkOrderOperation(gWorkOrderStep)).then(data => {
                this.loadWoOperationsList(this.domain.selectedWorkOrderData);
            });
        }
    }

    refreshData(): void {
        if (this.domain.current.lastQuery) {
            this.setupCustomStoreForQuery(this.domain.current.lastQuery);
        }
    }

    // Bug 2641233: select the just-saved batch row (matched by dynamicKey in the loaded data) and arm the restore.
    applyPendingBatchHighlight(gridData: ShopFloorWorkOrderItem[]): void {
        const targetKey = this.domain.pendingHighlightRowKey;
        this.domain.pendingHighlightRowKey = null;
        const rowIndex = (gridData ?? []).findIndex(row => row[this.domain.getKeyName()] === targetKey);
        if (rowIndex < 0) { return; }
        const dataGrid = this.getDataGridBasedOnQueryType(this.domain.current.queryType);
        const pageIndex = dataGrid?.pageIndex() ?? 0;
        const meta = { rowKey: targetKey, rowIndex, pageIndex, rowData: gridData[rowIndex] };
        const gs = this.domain.gridStateInfo;
        gs.selectedHeaderRow = meta;
        gs.selectedHeaderRowIndex = rowIndex;
        gs.selectedHeaderRowPageIndex = pageIndex;
        gs.allSelectedRows = [meta];
        gs.shouldUpdateSelectionOnNextLoad = true;
        gs.listQueryInitiated = false;
    }
    
    executeFromQueryBuilder(params: QueryBuilderQueryType) {
        const useShowRouteOperations = params.showRouteOperations;
        this.domain.current.showRouteOperations = useShowRouteOperations;
        params.showRouteOperations = useShowRouteOperations;

        if (useShowRouteOperations) {

            this.domain.setQueryType("SFE_WO_ROUTE");
            this.updateToolbarCheckbox("SFE_WO_ROUTE", true);
        } else {
            if (params.queryType == "SFE_WO") {
                this.domain.setQueryType("SFE_WO");
                this.updateToolbarCheckbox("SFE_WO", false);
            } else if (params.queryType == "SFE_TI") {
                this.domain.setQueryType("SFE_TI");
            }
        }
        this.setupCustomStoreForQuery(params);
    }

    private updateToolbarCheckbox(queryType: string, checked: boolean): void {
        const grid = this.getDataGridBasedOnQueryType(queryType);
        if (grid) {
            grid.option("toolbar.items[0].options.value", checked);
        }
    }

    onQueryPopUpReady(val: TipBooleanType[]): void {
        Promise.all([this.domain.sfSessionVarsPromise, this.domain.clockStatePromise]).then(() => {
            let runDefault: TipBooleanType = 'F';
            if (this.stateParams.data) {
                // Bug 2680598: populate query builder UI from dashboard-supplied conditions
                // dashboard callers go through the original path unchanged.
                const dashParams = this.stateParams.data.params;
                if (dashParams?.queryType && dashParams?.conditions && !dashParams?.QEChoice) {
                    const queryBuilder = this.sfeQueryBuilderComponet();
                    if (queryBuilder) {
                        queryBuilder.setCurrentQuery({
                            conditions: dashParams.conditions,
                            showGroupOp: dashParams.showGroupOp
                        } as any);
                        queryBuilder.prepareUIFields();
                    }
                }
                return;
            } else if (!objectIsEmpty(this.domain.current.lastQuery)) {
                this.domain.gridStateInfo.shouldUpdateSelectionOnNextLoad = this.domain.gridStateInfo.selectedHeaderRowIndex != null;

                // Restore query builder UI from lastQuery
                const queryBuilder = this.sfeQueryBuilderComponet();
                if (queryBuilder && this.domain.current.lastQuery.conditions) {
                    // Convert lastQuery parameters to QueryRecord format for UI display
                    const queryRecord: any = {
                        conditions: this.domain.current.lastQuery.conditions,
                        showGroupOp: this.domain.current.lastQuery.showGroupOp
                    };
                    queryBuilder.setCurrentQuery(queryRecord);
                    queryBuilder.prepareUIFields();
                }

                // Execute the last query
                this.setupCustomStoreForQuery(this.domain.current.lastQuery);
                // Don't run default popup - we already restored the query UI and executed the query
                return;
            } else if (this.domain.sfeClockState?.transactType === "I") {
                // Run query to get cloked operation step and nav to instructions
                this.gotoClockedInTask();
                return;
            } else {
                runDefault = 'T';
                // override queryType pref if default query
                if (val[1] == 'T') {
                    this.domain.setQueryType("SFE_TI");
                } else {
                    this.domain.setQueryType("SFE_WO");
                }
            }
            const queryParams: SfeDefaultQueryType = {
                queryType: this.domain.getQueryType() == "SFE_TI" ? "SFE_TI" : "SFE_WO",
                doRun: runDefault
            }
            const queryBuilder = this.sfeQueryBuilderComponet();
            if (queryBuilder) {
                queryBuilder.defaultSFEQueryPopup(queryParams);
            }
        });
    }

    gotoClockedInTask(): void {
        this.sfeClockState = structuredClone(this.domain.sfeClockState);
        let params: QueryBuilderQueryType = {};
        let tempCondition: QueryConditionType = {};
        let crit = [ tempCondition ];
        params.queryType = "SFE_WO";
        tempCondition.columnValue = 165;
        tempCondition.operationValue = "1";
        tempCondition.criteriaValue = [ this.sfeClockState.workOrder ];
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
    }

    getSfeMaterialAllocationListByWorkOrder(dataWorkOrder: string): SfeMaterialAllocationDTO[] {
        let matchedItems = [];
        matchedItems = this.domain.current.sfeMaterialAllocationList.filter(item => item.workOrder == dataWorkOrder);
        return matchedItems;
    }

    numberProcess(lval: number, compare: string, rarr: number[]): boolean {
        let res = false;
        for (const element of rarr) {
            let val = element;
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
                if (data.customDataSegments?.elapsedTime) {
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
                    for (const element of arr) {
                        let val = element;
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
                if (data.customDataSegments?.timeLapseWarning) {
                    for (const element of arr) {
                        let val = element;
                        if (crit.operationValue == "DAYREMAIN" && data.customDataSegments.timeLapseWarning.elementValue) {
                            return this.dayRemainProcess(data.customDataSegments.timeLapseWarning.elementValue, val);
                        }
                    }
                }
                return false;
            case "timeLapseExpirationDate":
                if (data.customDataSegments?.timeLapseExpirationDate) {
                    for (const element of arr) {
                        let val = element;
                        if (crit.operationValue == "DAYREMAIN" && data.customDataSegments.timeLapseExpirationDate.elementValue) {
                            return this.dayRemainProcess(data.customDataSegments.timeLapseExpirationDate.elementValue, val);
                        }
                    }
                }
                return false;
            case "shelfLifeExpirationDate":
                if (this.domain.current.sfeMaterialAllocationList && this.domain.current.sfeMaterialAllocationList.length > 0) {
                    for (const element of arr) {
                        let val = element;
                        if (crit.operationValue == "DAYREMAIN") {
                            data.matchedSfeMaterialAllocationList ??= this.getSfeMaterialAllocationListByWorkOrder(data.workOrder);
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
                    for (const element of arr) {
                        let val = element;
                        if (crit.operationValue == "DAYREMAIN") {
                            data.matchedSfeMaterialAllocationList ??= this.getSfeMaterialAllocationListByWorkOrder(data.workOrder);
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
                    for (const element of arr) {
                        let val = element;
                        if (crit.operationValue == "DAYREMAIN") {
                            data.matchedSfeMaterialAllocationList ??= this.getSfeMaterialAllocationListByWorkOrder(data.workOrder);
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
                    data.matchedSfeMaterialAllocationList ??= this.getSfeMaterialAllocationListByWorkOrder(data.workOrder);
                    let matchedItems = data.matchedSfeMaterialAllocationList.filter(item => {
                        return this.numberProcess(item.remainingCoolerMinutes, crit.operationValue, arr);
                    });
                    data.matchedSfeMaterialAllocationList = matchedItems;
                    return data.matchedSfeMaterialAllocationList.length > 0;
                }
                return false;
            case "matHandlingExpLifeDate":
                if (this.domain.current.sfeMaterialAllocationList && this.domain.current.sfeMaterialAllocationList.length > 0) {
                    for (const element of arr) {
                        let val = element;
                        if (crit.operationValue == "DAYREMAIN") {
                            data.matchedSfeMaterialAllocationList ??= this.getSfeMaterialAllocationListByWorkOrder(data.workOrder);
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
                    for (const element of arr) {
                        let val = element;
                        if (crit.operationValue == "DAYREMAIN") {
                            data.matchedSfeMaterialAllocationList ??= this.getSfeMaterialAllocationListByWorkOrder(data.workOrder);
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
                    for (const element of arr) {
                        let val = element;
                        if (crit.operationValue == "DAYREMAIN") {
                            data.matchedSfeMaterialAllocationList ??= this.getSfeMaterialAllocationListByWorkOrder(data.workOrder);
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
                    for (const element of arr) {
                        let val = element;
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
            for (const element of conditions) {
                let obj = element;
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
            for (const element of conditions) {
                let obj = element;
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
            for (const element of this.formattingConditions) {
                let cf = element;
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
        const conditionFormat = this.conditionFormatComponent();
        if (conditionFormat) {
            conditionFormat.openConditionFormat();
        }
    }

    formatConditionsUpdated(e: ConditionFormatEvent) {
        this.formattingConditions = e.conditionList;
        const dataGrid = this.getDataGridBasedOnQueryType(this.domain.current.queryType);
        if (dataGrid) {
            dataGrid.refresh();
        }
    }
}
