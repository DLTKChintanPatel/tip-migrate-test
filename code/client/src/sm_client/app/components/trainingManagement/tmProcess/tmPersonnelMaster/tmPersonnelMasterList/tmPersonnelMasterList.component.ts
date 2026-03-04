// LINT_TAG 5122343D708422B20A2F8334287B7421EDEA00A5413B018F81E104891900B336
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import { Router } from '@angular/router';
import { Component, OnInit, OnDestroy, AfterViewInit, ViewChild } from '@angular/core';
import { TmPersonnelMasterCommonController } from '../tmPersonnelMasterCommon.controller';
import { TmPersonnelMasterDomain } from '../tmPersonnelMaster.domain';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { TmPersonnelMasterListService } from './tmPersonnelMasterList.svc';
import { TipGridDataSource } from 'src/sm_client/app/components/tipBasicComponents/grid/gridDataSource.util';
import PivotGridDataSource from 'devextreme/ui/pivot_grid/data_source';
import { GridComponent, gridDoubleClick } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { TipGridConfig, TipGridConfigPreparationParams } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { QueryBuilderConfig, QueryParamsType, QueryBuilderQueryType, QuerySourceType } from 'src/sm_client/app/components/tipBasicComponents/query-builder/query-builder.types';
import { TipPivotGridHelper } from 'src/sm_client/app/components/tipBasicComponents/tip-pivot-grid/tip-pivot-grid-helper';
import { TipPivotGridComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-pivot-grid/tip-pivot-grid.component';
import { TipPivotGridConfig } from 'src/sm_client/app/components/tipBasicComponents/tip-pivot-grid/tip-pivot-grid.types';
import { DOMAIN_EVENT_TYPES, GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { TmPersonnelDTO } from 'src/sm_client/app/common/dataservice/dto/tmPersonnelDTO.model';
import { QueryRequestDTO } from 'src/sm_client/app/common/dataservice/dto/queryRequestDTO.model';
import { TmPersonnelMasterService } from '../tmPersonnelMaster.svc';
import { QueryBuilderComponent } from 'src/sm_client/app/components/tipBasicComponents/query-builder/query-builder.component';
import { firstValueFrom } from 'rxjs';
import CustomStore from 'devextreme/data/custom_store';
import { LoadResultObject } from 'devextreme/common/data';
import { isNullOrEmpty, isObjectNullOrEmpty } from 'src/sm_client/app/utils/objectUtils';
import { listNullOrEmpty } from 'src/sm_client/app/utils/listUtils';

@Component({
    selector: 'tm-personnel-master-list',
    templateUrl: './tmPersonnelMasterList.html',
    standalone: true,
    imports: [TipPivotGridComponent, QueryBuilderComponent, GridComponent],

})
export class TmPersonnelMasterListComponent extends TmPersonnelMasterCommonController implements OnInit, OnDestroy, AfterViewInit {
    @ViewChild(GridComponent) dataGrid: GridComponent;
    @ViewChild(TipPivotGridComponent) pivotGridComponent: TipPivotGridComponent;
    tmPersonnelMasterListService: TmPersonnelMasterListService;
    queryArg: QueryBuilderConfig;
    gridListContainer: GRID_CONTAINERS_GENERIC_NAMES;
    gridListGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    gridListConfig: TipGridConfig<TmPersonnelDTO>;
    gridListHelper: GridHelper;
    gridListDataSource: TipGridDataSource<TmPersonnelDTO>;
    tmPersonnelMasterListGridData: TmPersonnelDTO[];
    tmPersonnelMasterListGridCustomStore: CustomStore;
    pivotGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    pivotGridGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    pivotGridConfig: TipPivotGridConfig = {};
    pivotGridHelper: TipPivotGridHelper;
    pivotDataSource: PivotGridDataSource;
    loadPivotGrid: boolean;
    shouldNavigateToFormViewTab: boolean;

    constructor(tmPersonnelMasterDomain: TmPersonnelMasterDomain, tmPersonnelMasterService: TmPersonnelMasterService, tmPersonnelMasterListService: TmPersonnelMasterListService, tipSharedService: TipSharedService, router: Router) {
        super('tmPersonnelMasterList', tmPersonnelMasterDomain, tmPersonnelMasterService, tipSharedService, router);
        this.domain = tmPersonnelMasterDomain;
        this.tmPersonnelMasterListService = tmPersonnelMasterListService;
        this.pivotGridContainer = GRID_CONTAINERS_GENERIC_NAMES.TM_PERSONNEL_MASTER_LIST_PIVOT_CONTAINER;
        this.pivotGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.TM_PERSONNEL_MASTER_LIST_PIVOT_GENERIC_NAME;
        this.gridListContainer = GRID_CONTAINERS_GENERIC_NAMES.TM_PERSONNEL_MASTER_LIST_GRID_CONTAINER;
        this.gridListGenericName = GRID_CONTAINERS_GENERIC_NAMES.TM_PERSONNEL_MASTER_LIST_GRID_GENERIC_NAME;
        this.loadPivotGrid = true;
        this.queryArg = {
            "queryType":    'TM_PM',
            "accessName":   '',
            "useDefault":   true,
            "autoLoad":     true,
            "addCol":       this.domain.addCol
        };
    }

    ngOnInit(): void {
        super.onInit();
        this.domain.isPivotGridUpdated = false;
        if (!this.domain.startMs) {
            this.domain.startMs = this.tipSharedService.angularDataService.getStartMs();
        }

        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.RECORD_CHANGED, () => {
            this.refreshList();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
        if (this.domain.gridStateInfo.selectedHeaderRowIndex != null) {
            this.domain.gridStateInfo.shouldUpdateSelectionOnNextLoad = true;
        }
    }

    ngAfterViewInit() {
        this.domain.dataGrid = this.dataGrid;
        this.gridListHelper = new GridHelper(this.tipSharedService.angularDataService, this.gridListContainer,
            this.gridListGenericName, this.dataGrid.getGridInstance());
        this.pivotGridHelper = new TipPivotGridHelper(this.tipSharedService.angularDataService, this.pivotGridContainer,
            this.pivotGridGenericName, this.pivotGridComponent.getPivotInstance());
        this.gridListConfig = this.getListGridConfigs();
        this.pivotGridConfig = this.getPivotGridConfig();
        this.loadData();
    }

    loadData() {
        this.tmPersonnelMasterListGridData = [];
        if (this.domain.shouldPerformOpenQueryOnGridLoad()) {
            this.domain.resetGridStateAfterRecordCreationForOpenQuery(this.dataGrid);
            this.queryData();
        } else if (!isObjectNullOrEmpty(this.domain.lastQuery)) {
            this.queryArg.autoLoad = false;
            this.queryData(this.domain.lastQuery);
        }
    }

    getListGridConfigs() {
        let gridConfig = this.dataGrid.getDefaultGridConfigWithPagination<TmPersonnelDTO>(this.prepareGetGridConfigParams());
        gridConfig.columns = this.tmPersonnelMasterListService.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.toolbar = this.gridListHelper.getToolBarConfig(gridConfig.columns);
        gridConfig.toolbar.items.push(GridHelper.getRefreshConfig(this.vari[0], this.refreshList.bind(this)));
        gridConfig.toolbar.items.push(GridHelper.activatePivotGrid(this.vari[0], this.pivotGridComponent, () => this.openPivotGrid()));
        return gridConfig;
    }

    queryFomQueryBuilder($event: QueryParamsType) {
        this.domain.gridStateInfo.listQueryInitiated = true;
		this.domain.initGridStateInfo();
        this.queryData($event.params, $event.querySource);
    }

    queryData(params?: QueryBuilderQueryType, qsource?: QuerySourceType): void {
        $log.info('queryData');
        if (isObjectNullOrEmpty(params)) {
            params = { queryType: "TM_PM", conditions: '{}' };
        }
        if (!isNullOrEmpty(qsource) && qsource == 'QF') {
            this.domain.qfQuery = lodash.cloneDeep(params);
        }
        if (this.dataGrid && this.dataGrid.getGridInstance() && !listNullOrEmpty(this.dataGrid.getGridInstance().getCombinedFilter())) {
            let loadoption = {filter: this.dataGrid.getGridInstance().getCombinedFilter()};
            params.loadOptions = this.dataGrid.extractValidLoadOptionsAsPlainObject(loadoption);
        }
        params.rStatus =  this.domain.addCol.showLine.val == true ? "A" : "I";
        this.domain.lastQuery = params;
        this.setupCustomStoreForQuery(params);
    }

    setupCustomStoreForQuery(params: QueryBuilderQueryType): void {
        this.tmPersonnelMasterListGridCustomStore = this.dataGrid.setupCustomStoreForQuery(
            this.domain.getKeyName(),
            params,
            (params) => this.performTmPersonnelMasterQuery(params)
        );
    }

    async performTmPersonnelMasterQuery(params: QueryBuilderQueryType, isPivotGridQuery = false): Promise<LoadResultObject> {
        try {
            const data = await firstValueFrom(this.tmPersonnelMasterListService.listPersonnelMaster(params));
            let tmPersonnelMasterGridData: TmPersonnelDTO[] = data.tmPersonnelDTO ?? [];

            if (data.message && !this.isMessageTypeInfo(data.message, data.messageType)) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
            }
            this.domain.isPivotGridUpdated = isPivotGridQuery;
            tmPersonnelMasterGridData.forEach(record => this.convertDate(record));
            this.domain.originalGridData = lodash.cloneDeep(tmPersonnelMasterGridData);
            this.domain.currentGridResults = lodash.cloneDeep(this.domain.originalGridData);
            return {
                "data": tmPersonnelMasterGridData,
                "totalCount": data.totalCount ?? 0
            };
        } catch (err) {
            this.messageDialogBoxService.show(err, MESSAGE_DIALOG_BOX.OK);
            return {
                "data": [],
                "totalCount": 0
            };
        }
    }

    clearQuery(): void {
        this.domain.qfQuery = {};
    }

    refreshList() {
        if (this.domain.lastQuery) {
            this.queryArg.autoLoad = false;
            this.queryData(this.domain.lastQuery);
        }
    }


    prepareGetGridConfigParams(): TipGridConfigPreparationParams {
        return {
            "isListGrid": true,
            "dataSource": this.tmPersonnelMasterListGridCustomStore,
            "gridContainer": this.gridListContainer,
            "gridHelper": this.gridListHelper,
            "performTaskAfterQueryFunc": () => this.buildAdditionalGridColumns(),
            "onHeaderSelectionChangedFunc": (data, navigateToRecord) => this.listGridSelect(data, navigateToRecord),
            "isMultiSelect": true
        };
    }

    listGridSelect(rowData: TmPersonnelDTO, navigateToPage: boolean): void {
        const keyName = this.domain.getKeyName();
        const freshRecord = this.domain.currentGridResults?.find(r => r[keyName] == rowData[keyName]);
        this.setRecord(freshRecord || rowData);
        navigateToPage ||= this.shouldNavigateToFormViewTab;
        this.shouldNavigateToFormViewTab = false;
        GridHelper.scrollToSelectedListRowStandard(this.dataGrid.getGridInstance(), rowData[this.domain.getKeyName()]);
        if (navigateToPage) {
            this.navToFormViewTab();
        }
    }

    getPivotGridConfig() {
        let pivotGridConfig = TipPivotGridComponent.defaultPivotGridConfig();
        pivotGridConfig.stateStoring = this.pivotGridHelper.initGridStateStoring();
        return pivotGridConfig;
    }

    buildAdditionalGridColumns() {
        let dataGrid = this.dataGrid.getGridInstance();
        let columns = this.tmPersonnelMasterListService.getListGridColumns(this.vari[0]);
        let additionalColumns = GridHelper.getAdditionalGridColumns(this.vari[0], dataGrid, this.domain.originalGridData, columns, []);
        additionalColumns = additionalColumns && additionalColumns.length > 0 ? additionalColumns : columns;
        return additionalColumns;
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
        this.performTmPersonnelMasterQuery(this.domain.lastQuery, true).then((response) => {
            this.pivotDataSource = TipPivotGridComponent.makePivotGridDataSource(response.data, this.buildAdditionalGridColumns());
        });
    }
}
