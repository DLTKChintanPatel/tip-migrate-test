import $log from 'hlog';
import { OnInit, OnDestroy, AfterViewInit, viewChild, Component, signal } from '@angular/core';
import { Router } from '@angular/router';
import { DmProcessCommonController } from '../dmProcessCommon.controller';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { DmProcessDomain } from '../dmProcess.domain';
import { DmListService } from './dmList.service';
import { DmProcessService } from '../dmProcess.service';
import { DmDocument } from 'src/sm_client/app/common/dataservice/domain/dmDocument.model';
import { QueryBuilderConfig, QueryBuilderQueryType, QueryParamsType, QuerySourceType } from '../../../tipBasicComponents/query-builder/query-builder.types';
import { GridComponent } from '../../../tipBasicComponents/grid/grid.component';
import { TipGridDataSource } from '../../../tipBasicComponents/grid/gridDataSource.util';
import { GridHelper } from '../../../tipBasicComponents/grid/gridHelper.util';
import { TipPivotGridComponent } from '../../../tipBasicComponents/tip-pivot-grid/tip-pivot-grid.component';
import { TipPivotGridConfig } from '../../../tipBasicComponents/tip-pivot-grid/tip-pivot-grid.types';
import { TipGridConfigPreparationParams, TipGridColumn, TipGridConfig } from '../../../tipBasicComponents/grid/grid.types';
import lodash from 'lodash';
import { TipPivotGridHelper } from '../../../tipBasicComponents/tip-pivot-grid/tip-pivot-grid-helper';
import { listNullOrEmpty } from 'src/sm_client/app/utils/listUtils';
import PivotGridDataSource from 'devextreme/ui/pivot_grid/data_source';
import { CleanUpEvents, StateTransitionInfo } from '../../../baseComponent.controller';
import { NotificationService } from 'src/sm_client/app/common/notification/notification.service';
import CustomStore from 'devextreme/data/custom_store';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import dxDataGrid from 'devextreme/ui/data_grid';
import { isObjectNullOrEmpty } from 'src/sm_client/app/utils/objectUtils';
import { LoadResultObject } from 'devextreme/common/data';
import { QueryBuilderComponent } from 'src/sm_client/app/components/tipBasicComponents/query-builder/query-builder.component';
import { FeatureFlagService } from 'src/sm_client/app/common/featureFlag/featureFlag.service';
import { FeatureFlagKeys } from 'src/sm_client/app/common/featureFlag/feature-flag-keys';

@Component({
    selector: 'dm-list',
    templateUrl: './dmList.html',
    standalone: true,
    imports: [
        TipPivotGridComponent,
        QueryBuilderComponent,
        GridComponent
    ]
})

export class DmList extends  DmProcessCommonController implements OnInit, OnDestroy, AfterViewInit  {
    qyeryButton = signal<boolean>(false);
    loadPivotGrid = signal<boolean>(true);
    // MIGRATION: StateParams replaced with any type for Angular Router compatibility
    stateParams: any;
    passedQuery: any;
    autoload = signal<boolean>(true);
    clickTimer: number = null;
    lastRowCLickedId: number = null;
    goingToStateWithoutSaving: string;

    dataGrid = viewChild.required<GridComponent>('dmListGrid');
    pivotGridComponent = viewChild.required(TipPivotGridComponent);
    dmListGridContainer: string;
    dmListGenericName: string;
    pivotGridContainer: string;
    pivotGridGenericName: string;
    dmListGridData = signal<DmDocument[]>([]);
    dmListGridConfig = signal<TipGridConfig<DmDocument>>(null);
    queryArg = signal<QueryBuilderConfig>(null);
    gridHelper: GridHelper;
    gridDataSource: TipGridDataSource<DmDocument>;
    repaintGrid = signal<boolean>(false);

    pivotGridConfig = signal<TipPivotGridConfig>({});
    pivotGridHelper: TipPivotGridHelper;
    pivotDataSource = signal<PivotGridDataSource>(null);
    selectionUpdated = signal<boolean>(false);
    dmListGridCustomStore = signal<CustomStore>(null);
    isGridContentReadyExecuted = signal<boolean>(false);

    constructor(domain: DmProcessDomain, tipSharedService: TipSharedService, private dmListService: DmListService, public dmProcessService: DmProcessService, notificationService: NotificationService, router: Router,
            private featureFlagService: FeatureFlagService) {
            super("dmList", domain, tipSharedService, dmProcessService, notificationService, router);
    }

    ngOnInit(): void {
        super.onInit();
        this.domain.gridStateInfo.listQueryInitiated  = false;
        this.selectionUpdated.set(false);
		this.domain.isPivotGridUpdated = false;
        this.dmListGridContainer = 'dmListGridContainer';
        this.dmListGenericName = this.enums.GRID_CONTAINERS_GENERIC_NAMES.DOCUMENT_MANAGMENT_LIST_GENERIC_NAME;
        this.qyeryButton.set(false);
        this.disObsoleteBtn(true);
        this.pivotGridContainer = this.enums.GRID_CONTAINERS_GENERIC_NAMES.DM_LIST_PIVOT_CONTAINER;
        this.pivotGridGenericName = this.enums.GRID_CONTAINERS_GENERIC_NAMES.DM_LIST_PIVOT_GENERIC_NAME;
        this.loadPivotGrid.set(true);
        this.stateParams = this.tipSharedService.navigationService.getCurrentParams();
        this.domain.sName = this.tipSharedService.stateInfoService.getCurrentState();
        if (this.stateParams.data) {
            this.passedQuery = this.stateParams.data.params;
            $log.info("passedQuery: ", this.passedQuery);
        }
        this.autoload.set((this.domain.dmResults().length > 0 || this.passedQuery) ? false : true);

        if (!this.domain.addCol && this.featureFlagService.isEnabled(FeatureFlagKeys.QUERYBUILDER_INCLUDE_INACTIVE_TYPES)) {
            this.domain.addCol = {
                "activeNullOption": {
                    "display": false,
                    "label":   'ACTIVE',
                    "val":     null
                }
            };
        }

        this.queryArg.set({
            "queryType":    'DM',
            "accessName":   '',
            "useDefault":   true,
            "autoLoad":     this.autoload(),
            "addCol":       this.domain.addCol
        });

        this.dmListGridData.set(this.domain.dmResults());
        this.domain.currentGridResults.set(lodash.cloneDeep(this.dmListGridData()));

        this.subscribeToEventQueueService(this.domain, 'SELECTED_ROW_CHANGED',  () => {
            this.changeSelectedRow();
        });

        this.subscribeToEventQueueService(this.domain, 'RECORD_REFRESHED',  () => {
            this.refreshData();
        });
        if(this.domain.isRecordRefreshing) {
            this.refreshData();
        }
        super.recordLockCheck();
        this.isGridContentReadyExecuted.set(false);
    }

    ngOnDestroy(): void {
        if (this.domain.gridStateInfo.selectedHeaderRowIndex != null) {
			this.domain.gridStateInfo.shouldUpdateSelectionOnNextLoad = true;
		}

        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.gridHelper = new GridHelper(this.angularDataService, this.dmListGridContainer, this.dmListGenericName, this.dataGrid().getGridInstance());
        this.pivotGridHelper = new TipPivotGridHelper(this.tipSharedService.angularDataService, this.pivotGridContainer, this.pivotGridGenericName, this.pivotGridComponent().getPivotInstance());
        this.gridDataSource = new TipGridDataSource(
            this.domain.getOriginalGridData.bind(this.domain),
            this.domain.getCurrentGridResults.bind(this.domain),
            this.domain.getSelectedListRow.bind(this.domain),
            this.domain.getCurrentRecordIndex.bind(this.domain),
            this.domain.setCurrentGridResults.bind(this.domain),
            this.domain.setSelectedListRow.bind(this.domain),
            this.domain.setCurrentRecordIndex.bind(this.domain),
            );

        // Set grid config with proper language check
        if (isObjectNullOrEmpty(this.lang())) {
            this.subscribeToEventQueueService(this.tipSharedService.appDomain, 'LANGUAGE_READY', () => {
                this.dmListGridConfig.set(this.listGetGridConfig());
            });
        } else {
            this.dmListGridConfig.set(this.listGetGridConfig());
        }

        this.gridDataSource.refreshMapSource();
        this.loadListGridBasedOnPreviousActions();
    }

    loadListGridBasedOnPreviousActions(): void {
        let url = new URL(window.location.href);
        if (this.domain.shouldPerformOpenQueryOnGridLoad()) {
            this.domain.resetGridStateAfterRecordCreationForOpenQuery(this.dataGrid());
            let params = { queryType: "DM", conditions: '{}' };
            this.loadDmListGrid(params);
        } else if (this.stateParams.dmsn || (url && url.searchParams && url.searchParams.get("dmsn"))) {
            // Check both state parameters AND URL search parameters for dmsn
            let dmNumber = this.stateParams.dmsn || (url && url.searchParams && url.searchParams.get("dmsn"));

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
        } else if (!isObjectNullOrEmpty(this.domain.lastQuery)) {
            this.refreshData();
        }
    }

    prepareGetGridConfigParams(): TipGridConfigPreparationParams {
        return {
            "isListGrid": true,
            "dataSource": this.dmListGridCustomStore(),
            "gridContainer": this.dmListGridContainer,
            "gridHelper": this.gridHelper,
            "performTaskAfterQueryFunc": () => this.buildAdditionalGridColumns(),
            "onHeaderSelectionChangedFunc": (data, navigateToRecord) => this.listGridSelectionChanged(data, navigateToRecord),
            "isMultiSelect": false
        } as TipGridConfigPreparationParams;
    }

    listGridSelectionChanged(rowData: DmDocument, nav: boolean = false): void {
        this.domain.currentDmRecordIndex = this.domain.gridStateInfo.selectedHeaderRowIndex;
		this.domain.setSelectedListRow({ ...rowData });
		this.changeSelectedRow();
		this.listGridSelect({ ...rowData }, nav);
    }

    listGetGridConfig(): TipGridConfig<DmDocument> {
        let gridConfig = this.dataGrid().getDefaultGridConfigWithPagination(this.prepareGetGridConfigParams());
        gridConfig.columns = this.dmListService.getListGridColumns(this.lang());
        const superOnIninitialized = gridConfig.onInitialized;
		gridConfig.onInitialized = (e) => {
			superOnIninitialized(e);
		}

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info(`onContentReady start: ${new Date().getTime() - this.domain.startMs}`);
            e.component.beginUpdate();
            $log.info('onContentReady', e);
            superOnContentReady(e);
            this.isGridContentReadyExecuted.set(true);
            e.component.endUpdate();

        };

        const superOnSelectionChanged = gridConfig.onSelectionChanged;
		gridConfig.onSelectionChanged = (e) => {
            if(this.isGridContentReadyExecuted()) {
                superOnSelectionChanged(e);
            }
		}

        const superOnRowClick = gridConfig.onRowClick;
        gridConfig.onRowClick = (e) => {
            superOnRowClick(e);
            $log.info(`onRowClick start: ${new Date().getTime() - this.domain.startMs}`);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                // standard gridDoubleClick doesn't work, as we need both single & double click.
                // the only difference is whether or not we navigate to the new page
                if (this.clickTimer && this.lastRowCLickedId === e.rowIndex) {
                    clearTimeout(this.clickTimer);
                    this.clickTimer = null;
                    this.lastRowCLickedId = e.rowIndex;
                    this.listGridSelect(e.data, true, false);
                } else {
                    this.clickTimer = setTimeout( () => {
                        this.listGridSelect(e.data, false, false);
                    }, 350);
                }
                this.domain.obsoleteDis.set(e.data.dmStatus == 'OBS' ? true : false || e.data.dmStatus == 'VD' ? true : false);
                this.lastRowCLickedId = e.rowIndex;
                $log.info(`onRowClick end: ${new Date().getTime() - this.domain.startMs}`);
            }
        };

        gridConfig.toolbar = this.gridHelper.getToolBarConfig(gridConfig.columns);
        gridConfig.toolbar.items.push(GridHelper.getRefreshConfig(this.lang(), this.refreshData.bind(this)));
        gridConfig.toolbar.items.push(GridHelper.activatePivotGrid(this.lang(), this.pivotGridComponent(),  (() => this.openPivotGrid())));
        return gridConfig;
    }

    openPivotGrid() {
		if(!this.domain.isPivotGridUpdated) {
			this.setPivotGridConfig();
			this.updatePivotDataSource();
		}
	}

    setPivotGridConfig(): void {
        let columns = this.buildAdditionalGridColumns();
        let config = TipPivotGridComponent.defaultPivotGridConfig();
        config.stateStoring = this.pivotGridHelper.initGridStateStoring();
        this.pivotGridConfig.set(config);
    }

    buildAdditionalGridColumns(): TipGridColumn[] {
        let dataGrid = this.dataGrid().getGridInstance();
        let columns = this.dmListService.getListGridColumns(this.lang());

        let additionalColumns = GridHelper.getAdditionalGridColumns(this.lang(), dataGrid, this.dmListGridData(), columns, []);
        additionalColumns = !listNullOrEmpty(additionalColumns) ? additionalColumns : columns;
        return additionalColumns;
    }

    updatePivotDataSource(): void {
        if (isObjectNullOrEmpty(this.domain.lastQuery)) {
            return;
        }
        const params: QueryBuilderQueryType = {...this.domain.lastQuery, isAllDataRequired: true, requireTotalCount: false};

        this.performDmListQuery(params, true).then((data) => {
            this.pivotDataSource.set(TipPivotGridComponent.makePivotGridDataSource(data.data, this.buildAdditionalGridColumns()));
        });
    }

    refreshData(): void {
        if ( this.domain.lastQuery ) {
            this.queryArg.update(q => {
                q.autoLoad = false;
                return q;
            });
            var params = this.domain.lastQuery;
            this.loadDmListGrid( params );
        }
    }

    setupCustomStoreForQuery(params: QueryBuilderQueryType) {
        this.dmListGridCustomStore.set(this.dataGrid().setupCustomStoreForQuery(this.domain['ROW_KEY'], params, (params) => this.performDmListQuery(params)));
    }

    performDmListQuery(params: QueryBuilderQueryType, isPivotGridQuery = false): Promise<LoadResultObject> {
        return firstValueFrom(this.dmListService.queryDmDocument(params)).then(data => {
            const resultList = data.resultList ?? [];
            this.domain.isPivotGridUpdated = isPivotGridQuery;
            this.dataGrid().getGridInstance().beginUpdate();
            if (data.message && data.messageType != "INFO") {
                this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else if (!isPivotGridQuery && !params.exportingData) {
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
                this.domain.setCurrentGridResults(resultList);
                this.dmListGridData.set(resultList as unknown as DmDocument[]);
                this.domain.gridSettings = {};
                this.domain.dmResults.set(this.dmListGridData());
                this.domain.currentGridResults.set(lodash.cloneDeep(this.dmListGridData()));
                this.repaintGrid.set(true);
                this.gridDataSource.refreshMapSource();
            }
            this.dataGrid().getGridInstance().endUpdate();

            return Promise.resolve( {
                "data":       data.resultList ?? [],
                "totalCount": data.totalCount ?? 0
            });
        }).catch(err => {
            this.tipSharedService.messageDialogBoxService.show(err, this.enums.MESSAGE_DIALOG_BOX.OK);
            return Promise.resolve({
                "data":       [],
                "totalCount": 0
            });
        });;
    }

    loadDmListGrid(params: QueryBuilderQueryType, qsource?: QuerySourceType): void {
        if (qsource == 'QF') {
            this.domain.qfQuery = lodash.cloneDeep(params);
        }
        this.domain.lastQuery = params;
        if (this.dataGrid() && this.dataGrid().getGridInstance() && !listNullOrEmpty(this.dataGrid().getGridInstance().getCombinedFilter())) {
            let loadoption = {filter: this.dataGrid().getGridInstance().getCombinedFilter()};
            params.loadOptions = this.dataGrid().extractValidLoadOptionsAsPlainObject(loadoption);
        }
        if (params) {
            params.supplierSiteCodeMap = this.userData.supplierSiteCodeMap;
            this.setupCustomStoreForQuery(params);
        }
    }

    changeSelectedRow(shouldUpdateDataGrid: boolean = false): void {
        let dataGrid = this.dataGrid().getGridInstance();
        if (dataGrid && shouldUpdateDataGrid) {
            dataGrid.selectRows([this.domain.selectedListRow()], false);
            this.scrollToSelectedListRow(dataGrid, this.domain.gridStateInfo.currentPageIndex);
        }
        const selectedRow = this.domain.selectedListRow();
        this.domain.obsoleteDis.set(selectedRow?.dmStatus == 'OBS' ? true : false || selectedRow?.dmStatus == 'VD' ? true : false);
    }

    scrollToSelectedListRow(dataGrid: dxDataGrid, rowIndex: number): void {
        if (rowIndex >= 0) {
            let pgSize = dataGrid.pageSize();
            let pageIndex = Math.floor(rowIndex / pgSize);
            let gridPageIndex = dataGrid.pageIndex();
            if (pageIndex != gridPageIndex && pageIndex != (gridPageIndex + 1)) {
                dataGrid.pageIndex(pageIndex);
            }
        }
    }

    queryDm($event: QueryParamsType): void {
        this.domain.gridStateInfo.listQueryInitiated = true;
		this.domain.initGridStateInfo();
        this.loadDmListGrid($event.params, $event.querySource);
    }

    clearDmQuery(): void {
        this.domain.qfQuery = null;
    }

    cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean {
        $log.info("cleanup eventType =" + eventType);
        var doLogout = true;
        switch (eventType) {
            case "stateChange":
                if (eventType) {
                    const dmData = this.domain.dmData();
                    //Need to show warning when user wants to navigate to different screen without creating a DM - unless no dmsn then bypass because its either creating or just naving tabs
                    if (!this.domain.isFromUIConfiguration && !this.domain.saveDataDisable() && dmData.dmRecord && dmData.dmRecord.dmsn) {
                        this.goingToStateWithoutSaving = transitionInfo.goingToState;
                        doLogout = false;
                        let warningMessage = this.getVariMessage(this.lang().WARN_ON_NAVIGATION);
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                            .then(response => {
                                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                    if (this.goingToStateWithoutSaving) {
                                        this.domain.saveDataDisable.set(true);
                                        this.domain.resetDmData();
                                        this.navigate([this.goingToStateWithoutSaving]);
                                    }
                                }
                            });
                        return false;
                    }
                }
                super.cleanup();
                if (!transitionInfo.goingToState.includes("/dmprocess")) {
                    this.unlockDocument(false);
                }
                break;
            case "unloadHandler": {
                super.cleanup("unloadHandler");
                break;
            }
            case "tip:logout":
                super.cleanup();
                this.unlockDocument(true);
                break;
        }
        return doLogout;
    }
}
