import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild, ChangeDetectionStrategy, signal, viewChild } from "@angular/core";
import { NotificationService } from "src/sm_client/app/common/notification/notification.service";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { Router } from '@angular/router';
import { QueryBuilderConfig, QueryBuilderField, QueryBuilderQueryType, QueryParamsType } from "src/sm_client/app/components/tipBasicComponents/query-builder/query-builder.types";
import { SupplierMasterService } from "../supplierMaster.svc";
import { SupplierMasterCommonController } from "../supplierMasterCommon.controller";
import { SupplierMasterDomainNew } from "../supplierMasterNew.domain";
import { SupplierQueryService } from "./supplierQuery.svc";
import { GridComponent } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { GridHelper } from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import { TipPivotGridComponent } from "src/sm_client/app/components/tipBasicComponents/tip-pivot-grid/tip-pivot-grid.component";
import { dateToFrmtDate } from "src/sm_client/app/utils/dateUtils";
import { TipPivotGridHelper } from "src/sm_client/app/components/tipBasicComponents/tip-pivot-grid/tip-pivot-grid-helper";
import PivotGridDataSource from "devextreme/ui/pivot_grid/data_source";
import * as lodash from 'lodash';
import { GRID_CONTAINERS_GENERIC_NAMES } from "src/sm_client/app/components/common/enums-angular";
import { TipGridColumn, TipGridConfig, TipGridConfigPreparationParams } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { TipPivotGridConfig } from "src/sm_client/app/components/tipBasicComponents/tip-pivot-grid/tip-pivot-grid.types";
import dxDataGrid from "devextreme/ui/data_grid";
import { listNullOrEmpty } from "src/sm_client/app/utils/listUtils";
import CustomStore from "devextreme/data/custom_store";
import { isObjectNullOrEmpty } from "src/sm_client/app/utils/objectUtils";
import { QueryRequestDTO } from "src/sm_client/app/common/dataservice/dto/queryRequestDTO.model";
import { firstValueFrom } from "src/sm_client/app/utils/observableUtils";
import { LoadResultObject } from "devextreme/common/data/custom-store";
import { SupplierListResultDTO } from "src/sm_client/app/common/dataservice/dto/supplierListResultDTO.model";
import { QueryBuilderComponent } from 'src/sm_client/app/components/tipBasicComponents/query-builder/query-builder.component';

@Component({
    templateUrl: './supplierQuery.html',
    selector: 'supplier-query',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        TipPivotGridComponent,
        QueryBuilderComponent,
        GridComponent
    ]
})
export class SupplierQueryComponent extends SupplierMasterCommonController implements OnInit, OnDestroy, AfterViewInit {
    queryArg = signal<QueryBuilderConfig>(null);
    addCol: {[key: string]: QueryBuilderField;};
    smListGridContainer: string;
    smListGenericName: string;
    pivotGridConfig = signal<TipPivotGridConfig>({});
    smListGridConfig = signal<TipGridConfig<SupplierListResultDTO>>(null);
    pivotGridContainer: string;
    pivotGridGenericName: string;
    smListGridHelper: GridHelper;
    pivotGridComponent = viewChild.required<TipPivotGridComponent>(TipPivotGridComponent);
    smListGrid = viewChild.required<GridComponent>('smListGrid');
    pivotGridHelper: TipPivotGridHelper;
    pivotDataSource = signal<PivotGridDataSource>(null);
    smListGridCustomStore: CustomStore;

    constructor( public domain: SupplierMasterDomainNew, public tipSharedService: TipSharedService, public supplierQueryService: SupplierQueryService,
        public notificationService: NotificationService, router: Router, public supplierMasterService: SupplierMasterService) {
        super('supplierQuery', domain, tipSharedService, notificationService, supplierMasterService, router);
    }

    ngOnInit(): void {
        super.onInit();
        this.smListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.SUPPLIER_MASTER_LIST_CONTAINER;
        if (this.userData.activateSupplierBySiteCode) {
            this.smListGenericName = GRID_CONTAINERS_GENERIC_NAMES.SUPPLIER_MASTER_QUERY_GENERIC_NAME_SITE_MANAGED;
        } else {
            this.smListGenericName = GRID_CONTAINERS_GENERIC_NAMES.SUPPLIER_MASTER_QUERY_GENERIC_NAME_NON_SITE_MANAGED;
        }
        this.domain.setSupplierSelected(false);
        this.domain.setCurrentSupplier({});
        super.setHeaderInfo({});
        this.pivotGridContainer = this.enums.GRID_CONTAINERS_GENERIC_NAMES.SUPPLIER_MASTER_LIST_PIVOT_CONTAINER;
        this.pivotGridGenericName = this.enums.GRID_CONTAINERS_GENERIC_NAMES.SUPPLIER_MASTER_LIST_PIVOT_GENERIC_NAME;
        this.domain.isPivotGridUpdated = false;

        this.activate();
        this.addCol = {};
        this.addCol.active = {
            "display": 'ACTIVE',
            "val":     this.domain.getQuery()?.rStatus != "I"
        };
        this.addCol.scheduledAssetsOnly = {
            "display": this.showChildBUCheckBox(),
            "label":   'INCLUDE_CHILD_BU',
            "val":     this.domain.getQuery()?.queryLbu
        };
        // query builder component initialization
        this.queryArg.set({
            "queryType":  'SM',
            "accessName": 'SRfrmSupplier3',
            "useDefault": true,
            "autoLoad":   listNullOrEmpty(this.domain.getListGridCurrentPageResults()),
            "addCol":     this.addCol
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
		if (this.domain.gridStateInfo.selectedHeaderRowIndex != null) {
			this.domain.gridStateInfo.shouldUpdateSelectionOnNextLoad = true;
		}
    }

    ngAfterViewInit(): void {
        // Ensure grids are available before initializing helpers
        setTimeout(() => {
            this.smListGridHelper = new GridHelper(this.tipSharedService.angularDataService, this.smListGridContainer,
                this.smListGenericName, this.getGridInstance());

            if (isObjectNullOrEmpty(this.lang())) {
                this.subscribeToEventQueueService(this.tipSharedService.appDomain, 'LANGUAGE_READY', () => {
                    this.smListGridConfig.set(this.getListGridConfig());
                });
            } else {
                this.smListGridConfig.set(this.getListGridConfig());
            }
            this.subscribeToEventQueueService(this.tipSharedService.appDomain, 'UPDATE_LANG', () => {
                this.smListGridConfig.set(this.getListGridConfig());
            });
            this.pivotGridHelper = new TipPivotGridHelper(this.tipSharedService.angularDataService, this.pivotGridContainer,
                this.pivotGridGenericName, this.pivotGridComponent().getPivotInstance());

            this.loadListGridBasedOnPreviousActions();
        }, 0);
    }

    getGridInstance(): dxDataGrid {
        return this.smListGrid()?.getGridInstance();
    }

    getListGridConfig(): TipGridConfig<SupplierListResultDTO> {
        let gridConfig = this.smListGrid().getDefaultGridConfigWithPagination(this.prepareGetGridConfigParams());
        gridConfig.columns = this.supplierQueryService.getSupplierQueryGridColumnsT(this.lang(), this.userData.activateSupplierBySiteCode);
        gridConfig.toolbar = this.smListGridHelper.getToolBarConfig(gridConfig.columns);
        gridConfig.toolbar.items.push(GridHelper.getRefreshConfig(this.lang(), this.refreshData.bind(this)));
        gridConfig.toolbar.items.push(GridHelper.activatePivotGrid(this.lang(), this.pivotGridComponent(), () => this.openPivotGrid()));
        return gridConfig;
    }
    
    prepareGetGridConfigParams(): TipGridConfigPreparationParams {
        return {
            "isListGrid": true,
            "dataSource": this.smListGridCustomStore,
            "gridContainer": this.smListGridContainer,
            "gridHelper": this.smListGridHelper,
            "performTaskAfterQueryFunc": () => this.buildAdditionalGridColumns(),
            "onHeaderSelectionChangedFunc": (data, navigateToRecord) => this.listGridSelect(data, navigateToRecord),
            "isMultiSelect": true
        };
    }

    buildAdditionalGridColumns(): TipGridColumn[] {
        const columns = this.supplierQueryService.getSupplierQueryGridColumnsT(this.lang(), this.userData.activateSupplierBySiteCode);
        let additionalColumns = GridHelper.getAdditionalGridColumns(this.lang(), this.getGridInstance(), 
            this.domain.getListGridCurrentPageResults(), columns, []);
        additionalColumns = !listNullOrEmpty(additionalColumns) ? additionalColumns : columns;
        return additionalColumns;
    }
    
    listGridSelect(rowData: SupplierListResultDTO, navigateToPage: boolean): void {
        this.domain.dataEdited = false;
        super.clearDone();
        super.setupDomainValues(rowData);
        super.setHeaderInfo(rowData);
        GridHelper.scrollToSelectedListRowStandard(this.getGridInstance(), rowData[this.domain.getKeyName()]);
        this.getSrSetupRecord(rowData).then(data => {
            this.domain.setSrSetup(data);
            if (navigateToPage) {
                this.navigateToFirstAvailable(rowData);
            }
        });
    }
    
    loadListGridBasedOnPreviousActions(): void {
        if (this.domain.shouldPerformOpenQueryOnGridLoad()) {
            this.domain.resetGridStateAfterRecordCreationForOpenQuery(this.smListGrid());
            this.loadSmListGrid();
        } else if (!isObjectNullOrEmpty(this.domain.lastQuery)) {
            this.queryArg.update(q => ({ ...q, autoLoad: false }));
            this.loadSmListGrid(this.domain.lastQuery);
        } else {
            // Explicitly load data when autoLoad is true (initial navigation with no previous state)
            // This replaces reliance on query builder's autoLoad which may not trigger with OnPush
            const shouldAutoLoad = listNullOrEmpty(this.domain.getListGridCurrentPageResults());
            if (shouldAutoLoad) {
                this.loadSmListGrid();
            }
        }
    }

    loadSmListGrid(params?: QueryBuilderQueryType): void {
        this.domain.gridStateInfo.listQueryInitiated = true;
        if (isObjectNullOrEmpty(params)) {
            params = { queryType: "SM", conditions: '{}' };
        }

        if (!listNullOrEmpty(this.getGridInstance()?.getCombinedFilter())) {
            let loadoption = {filter: this.getGridInstance().getCombinedFilter()};
            params.loadOptions = this.smListGrid().extractValidLoadOptionsAsPlainObject(loadoption);
        }

        params.rStatus = this.addCol.active.val ? 'A' : 'I';
        params.queryLbu = this.addCol.scheduledAssetsOnly.val;
        this.domain.setQuery(params);
        this.setupCustomStoreForQuery(params);
    }
    
    setupCustomStoreForQuery(params: QueryBuilderQueryType): void {
        this.smListGridCustomStore = this.smListGrid().setupCustomStoreForQuery(
            this.domain.getKeyName(),
            params,
            (params) => this.performSmListQuery(params)
        );
    }
    
    async performSmListQuery(params: QueryBuilderQueryType, isPivotGridQuery = false): Promise<LoadResultObject> {
        try {
            const data = await firstValueFrom(this.supplierMasterService.getSupplierListData(params as QueryRequestDTO));
            let smListGridData: SupplierListResultDTO[] = data.supplierListResponseDTO ?? [];
            if (data.message && !this.isMessageTypeInfo(data.message, data.messageType)) {
                this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else if (!isPivotGridQuery && !params.exportingData) {
                smListGridData.forEach(rowData => rowData.lastReceipt = dateToFrmtDate(rowData.lastReceipt));
            }
            this.domain.isPivotGridUpdated = isPivotGridQuery;
            return {
                "data": smListGridData ?? [],
                "totalCount": data.totalCount ?? 0
            };
        } catch (err) {
            this.tipSharedService.messageDialogBoxService.show(err, this.enums.MESSAGE_DIALOG_BOX.OK);
            return {
                "data": [],
                "totalCount": 0
            };
        };
    }

    refreshData(): void {
        if (this.domain.lastQuery) {
            this.queryArg.update(q => ({ ...q, autoLoad: false }));
            this.loadSmListGrid(this.domain.lastQuery);
        }
    }

    queryData(queryParams: QueryParamsType): void {
        if (queryParams.querySource == 'QF') {
            this.domain.qfQuery = lodash.cloneDeep(queryParams.params);
        }
		this.domain.initGridStateInfo();
        this.loadSmListGrid(queryParams.params);
    }
    
    openPivotGrid(): void {		
        if(!this.domain.isPivotGridUpdated) {
            this.setPivotGridConfig();
            this.updatePivotDataSource();
        }
    }

    setPivotGridConfig(): void {
        const config = TipPivotGridComponent.defaultPivotGridConfig();
        config.stateStoring = this.pivotGridHelper.initGridStateStoring();
        this.pivotGridConfig.set(config);
    }

    updatePivotDataSource(): void {
        if (isObjectNullOrEmpty(this.domain.lastQuery)) {
            return;
        }
        this.performSmListQuery(this.domain.lastQuery, true).then((response) => {
            this.pivotDataSource.set(TipPivotGridComponent.makePivotGridDataSource(response.data, this.buildAdditionalGridColumns()));
        });
    }
}
