import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { NotificationService } from "src/sm_client/app/common/notification/notification.service";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import MessageDialogBoxService from "../../messageDialogBox/messageDialogBox.service";
import { ComplaintHandlingService } from "../complaintHandling.service";
import { ComplaintHandlingCommonController } from "../complaintHandlingCommon.controller";
import { ChListService } from "./chList.service";
import { GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from "src/sm_client/app/components/common/enums-angular";
import { ChListDTO } from "src/sm_client/app/common/dataservice/dto/chListDTO.model";
import { TipPivotGridConfig } from "src/sm_client/app/components/tipBasicComponents/tip-pivot-grid/tip-pivot-grid.types";
import { ShopFloorExecutionDomain } from "../../shopFloorExecution/shopFloorExecution.domain";
import { QueryBuilderConfig, QueryBuilderField, QueryBuilderQueryType, QueryConditionType, QueryParamsType } from "src/sm_client/app/components/tipBasicComponents/query-builder/query-builder.types";
import { GridComponent } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { GridHelper } from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import { TipGridColumn, TipGridConfig, TipGridConfigPreparationParams } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { TipPivotGridHelper } from "src/sm_client/app/components/tipBasicComponents/tip-pivot-grid/tip-pivot-grid-helper";
import PivotGridDataSource from "devextreme/ui/pivot_grid/data_source";
import { TipPivotGridComponent } from "src/sm_client/app/components/tipBasicComponents/tip-pivot-grid/tip-pivot-grid.component";
import * as lodash from 'lodash';
import { ChIdentification } from "src/sm_client/app/common/dataservice/domain/chIdentification.model";
import { ComplaintHandlingDomain } from "../complaintHandling.domain";
import { ChTypeDomain } from "../chAdministration/chModuleSetup/chType/chType.domain";
import { ShopFloorWorkOrderItem } from "../../shopFloorExecution/shopFloorExecution.types";
import { firstValueFrom } from "src/sm_client/app/utils/observableUtils";
import CustomStore from "devextreme/data/custom_store";
import { isObjectNullOrEmpty } from "src/sm_client/app/utils/objectUtils";
import { LoadResultObject } from "devextreme/common/data/custom-store";
import { listNullOrEmpty } from "src/sm_client/app/utils/listUtils";
import { QueryBuilderComponent } from 'src/sm_client/app/components/tipBasicComponents/query-builder/query-builder.component';

@Component({
    selector: "ch-list",
    templateUrl: "./chList.html",
    standalone: true,
    imports: [CommonModule, TipPivotGridComponent, QueryBuilderComponent, GridComponent],
    
})

export class ChListComponent extends ComplaintHandlingCommonController implements OnInit, OnDestroy, AfterViewInit {

    messageDialogBoxService: MessageDialogBoxService;
    passedQuery: any;
    chListGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    chListGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    pivotGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    pivotGridGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    pivotGridConfig: TipPivotGridConfig = {};
    addCol: {[key: string]: QueryBuilderField;};
    queryArg: QueryBuilderConfig;
    fromState: string;
    chListGridCustomStore: CustomStore;
    chListGridHelper: GridHelper;
    chListGridConfig: TipGridConfig<ChListDTO>;
    pivotGridHelper: TipPivotGridHelper;
    pivotDataSource: PivotGridDataSource;
    shouldNavigateToIdentification: boolean;
    
    @ViewChild(GridComponent) chListDataGrid: GridComponent;
    @ViewChild(TipPivotGridComponent) pivotGridComponent: TipPivotGridComponent;

    constructor(public chListService: ChListService, public domain: ComplaintHandlingDomain, public tipSharedService: TipSharedService, public complainthandlingservice: ComplaintHandlingService,
        public notificationService: NotificationService, public chTypeDomain: ChTypeDomain, shopFloorExecutionDomain: ShopFloorExecutionDomain, router: Router) {
        super("chList", domain, tipSharedService, notificationService, complainthandlingservice, chTypeDomain, router);
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        if (this.domain.isShopFloorCh) {
            this.domain.externalDomain = shopFloorExecutionDomain;
        }
    }

    ngOnInit(): void {
        super.onInit();
        this.fromState = this.tipSharedService.stateInfoService.getPreviousState();
        if (this.tipSharedService.navigationService.getCurrentParams().data) {
            this.passedQuery = this.tipSharedService.navigationService.getCurrentParams().data.params;
            // TODO: Fix hlog usage - $log.info("passedQuery: ", this.passedQuery);
        }

        this.chListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.COMPLAINT_HANDLING_LIST_GRID_CONTAINER;
        this.chListGenericName = GRID_CONTAINERS_GENERIC_NAMES.COMPLAINT_HANDLING_LIST_GENERIC_NAME;
        this.pivotGridContainer = GRID_CONTAINERS_GENERIC_NAMES.CH_LIST_PIVOT_GRID_CONTAINER;
        this.pivotGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.CH_LIST_PIVOT_GRID_GENERIC_NAME;
        this.domain.isPivotGridUpdated = false;
        this.domain.setProcessEnabled(false);
        this.domain.sName = this.lastDotName(this.currentStateName);

        // as we add in more external links, we'll want to conditional assign of externalDomain
        if (this.domain.isShopFloorCh && this.domain.externalDomain) {
            this.domain.externalDomain.tab = 'CH';
            this.loadSfeQuery(this.domain.externalDomain.selectedWorkOrderData);
        } else {
            this.domain.externalDomain = null;
        }

        this.addCol = {};
        this.addCol.radio = this.domain.sumDelRadioValue;
        this.queryArg = {
            "queryType":  'CH',
            "accessName": '',
            "useDefault": true,
            "autoLoad":   !this.domain.getListGridCurrentPageResults()?.length && !this.passedQuery,
            "addCol":     this.addCol
        };

        this.domain.setIsStateFromChUIConfig(false);

        this.subscribeToEventQueueService(this.domain, "SFE_RECORD_CHANGED", () => {
            this.loadSfeQuery(this.domain.externalDomain.selectedWorkOrderData);
            this.domain.clearRecordSpecificDomainData();
            if (this.domain.lastQuery) {
                this.loadChListGrid(this.domain.lastQuery);
            }
        });
    }
    ngOnDestroy(): void {
        super.onDestroy();
        if (this.domain.gridStateInfo.selectedHeaderRowIndex != null) {
            this.domain.gridStateInfo.shouldUpdateSelectionOnNextLoad = true;
        }
    }
    ngAfterViewInit(): void {
        this.chListGridHelper = new GridHelper(this.tipSharedService.angularDataService, this.chListGridContainer, 
            this.chListGenericName, this.chListDataGrid.getGridInstance())
        if (this.vari) {
            this.chListGridConfig = this.listGetGridConfig();
        } else {
            this.subscribeToEventQueueService(this.tipSharedService.appDomain, 'LANGUAGE_READY', () => {
                this.vari = this.tipSharedService.angularDataService.returnLanguage();
                this.chListGridConfig = this.listGetGridConfig();
            });
        }

        this.pivotGridHelper = new TipPivotGridHelper(this.tipSharedService.angularDataService, this.pivotGridContainer, 
            this.pivotGridGenericName, this.pivotGridComponent.getPivotInstance());

        this.loadListGridBasedOnPreviousActions();
    }

    listGetGridConfig(): TipGridConfig<ChListDTO> {
        let gridConfig = this.chListDataGrid.getDefaultGridConfigWithPagination(this.prepareGetGridConfigParams());
        gridConfig.columns = this.chListService.getListGridColumns(this.vari[0]);
        gridConfig.toolbar = this.chListGridHelper.getToolBarConfig(gridConfig.columns);
        gridConfig.toolbar.items.push(GridHelper.getRefreshConfig(this.vari[0], this.refreshData.bind(this)));
        gridConfig.toolbar.items.push(GridHelper.activatePivotGrid(this.vari[0], this.pivotGridComponent, () => this.openPivotGrid()));
        return gridConfig;
    }
    
    prepareGetGridConfigParams(): TipGridConfigPreparationParams {
        return {
            "isListGrid": true,
            "dataSource": this.chListGridCustomStore,
            "gridContainer": this.chListGridContainer,
            "gridHelper": this.chListGridHelper,
            "performTaskAfterQueryFunc": () => this.buildAdditionalGridColumns(),
            "onHeaderSelectionChangedFunc": (data, navigateToRecord) => this.listGridSelect(data, navigateToRecord),
            "isMultiSelect": true
        };
    }

    buildAdditionalGridColumns(): TipGridColumn[] {
        let dataGrid = this.chListDataGrid.getGridInstance();
        let columns: TipGridColumn[] = this.chListService.getListGridColumns(this.vari[0]);

        let additionalColumns: TipGridColumn[] = GridHelper.getAdditionalGridColumns(this.vari[0], dataGrid, 
            this.domain.getListGridCurrentPageResults(), columns, []);
        additionalColumns = lodash.size(additionalColumns) > 0 ? additionalColumns : columns;

        return additionalColumns;
    }

    listGridSelect(rowData: ChListDTO, navigateToPage: boolean): void {
        navigateToPage ||= this.shouldNavigateToIdentification;
        this.shouldNavigateToIdentification = false;
        this.domain.clearRecordSpecificDomainData();
        GridHelper.scrollToSelectedListRowStandard(this.chListDataGrid.getGridInstance(), rowData[this.domain.getKeyName()]);
        this.setRecord(rowData).then(() => {
            if (navigateToPage) {
                this.navigateToIdentificationTab(rowData);
            }
        });
    }

    navigateToIdentificationTab(rowData: ChIdentification): void {
        let params = { "chDTO": rowData, "fromState": this.fromState };
        this.navigateToIdentification(params);
    }

    loadListGridBasedOnPreviousActions(): void {
        if (this.passedQuery) {
            this.shouldNavigateToIdentification = true;
            this.loadChListGrid(this.passedQuery);
            this.passedQuery = null;
        } else if (this.domain.shouldPerformOpenQueryOnGridLoad()) {
            this.domain.resetGridStateAfterRecordCreationForOpenQuery(this.chListDataGrid);
            this.loadChListGrid();
        } else if (!isObjectNullOrEmpty(this.domain.lastQuery)) {
            this.queryArg.autoLoad = false;
            this.loadChListGrid(this.domain.lastQuery);
        }
    }

    loadChListGrid(params?: QueryBuilderQueryType): void {
        this.domain.gridStateInfo.listQueryInitiated = true;
        if (isObjectNullOrEmpty(params)) {
            params = { queryType: "CH", conditions: '{}' };
        }

        if (!listNullOrEmpty(this.chListDataGrid?.getGridInstance()?.getCombinedFilter())) {
            let loadoption = {filter: this.chListDataGrid.getGridInstance().getCombinedFilter()};
            params.loadOptions = this.chListDataGrid.extractValidLoadOptionsAsPlainObject(loadoption);
        }
        
        this.domain.lastQuery = params;
        this.setupCustomStoreForQuery(params);
    }
    
    setupCustomStoreForQuery(params: QueryBuilderQueryType): void {
        this.chListGridCustomStore = this.chListDataGrid.setupCustomStoreForQuery(
            this.domain.getKeyName(), 
            params, 
            (params) => this.performChListQuery(params)
        );
    }
    
    async performChListQuery(params: QueryBuilderQueryType, isPivotGridQuery = false): Promise<LoadResultObject> {
        try {
            const data = await firstValueFrom(this.complainthandlingservice.queryChList(params));
            let chListGridData: ChListDTO[] = data.chList ?? [];
            this.shouldNavigateToIdentification &&= chListGridData.length == 1;
            if (data.message && !this.isMessageTypeInfo(data.message, data.messageType)) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
            } else if (!isPivotGridQuery && !params.exportingData) {
                this.domain.pwAdmin = data.chPwadmin;
            }
            this.domain.isPivotGridUpdated = isPivotGridQuery;
            return {
                "data": chListGridData ?? [],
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

    openPivotGrid(): void {		
        if(!this.domain.isPivotGridUpdated) {
            this.setPivotGridConfig();
            this.updatePivotDataSource();
        }
    }

    setPivotGridConfig(): void {
        this.pivotGridConfig = TipPivotGridComponent.defaultPivotGridConfig();
        this.pivotGridConfig.stateStoring = this.pivotGridHelper.initGridStateStoring();
    }

    updatePivotDataSource(): void {
        if (isObjectNullOrEmpty(this.domain.lastQuery)) {;
            return;
        }
        this.performChListQuery(this.domain.lastQuery, true).then((response) => {
            this.pivotDataSource = TipPivotGridComponent.makePivotGridDataSource(response.data, this.buildAdditionalGridColumns());
        });
    }

    refreshData(): void {
        if (this.domain.lastQuery) {
            this.queryArg.autoLoad = false;
            this.shouldNavigateToIdentification = true;
            this.loadChListGrid(this.domain.lastQuery);
        }
    }

    queryCh(queryParams: QueryParamsType): void {
        if(queryParams.params.radioChoice === "SUM") {
            this.domain.sumDelRadioValue.radio1.check = true;
            this.domain.sumDelRadioValue.radio2.check = false;
        } else {
            this.domain.sumDelRadioValue.radio1.check = false;
            this.domain.sumDelRadioValue.radio2.check = true;
        }
        if (queryParams.querySource == 'QF') {
            this.domain.qfQuery = lodash.cloneDeep(queryParams.params);
        }
        this.domain.initGridStateInfo();
        this.shouldNavigateToIdentification = !queryParams.params.previewQuery;
        this.loadChListGrid(queryParams.params);
    }

    clearChQuery(): void {
        this.domain.qfQuery = null;
    }

    loadSfeQuery(workOrder: ShopFloorWorkOrderItem): void {
        if (!lodash.isEqual(this.domain.sfeWorkOrder, workOrder)) {
            this.domain.sfeWorkOrder = workOrder;
            let params: QueryBuilderQueryType = {};
            let tempCondition: QueryConditionType = {};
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
            this.domain.lastQuery = params;
        }
        this.domain.sfeOperation = this.domain.externalDomain.currentOperationInfo;
        this.domain.sfeClockState = this.domain.externalDomain.sfeClockState;
        this.domain.externalCreateFlag = (this.domain.externalDomain.currentOperationInfo?.woOperationStepRecord?.launchExternalType == 'N' 
            && this.domain.externalDomain.currentOperationInfo.woOperationStepRecord.operationStatus != 'C');
    }
}

export { ChListComponent as ChList };
