// TODO: Fix hlog import - import $log from "hlog";
import { OnInit, OnDestroy, AfterViewInit, ViewChild, Component } from '@angular/core';
import { Router } from '@angular/router';
import { DmProcessCommonController } from '../dmProcessCommon.controller';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { DmProcessDomain } from '../dmProcess.domain';
import { DmListService } from './dmList.service';
import { DmProcessService } from '../dmProcess.service';
import { DmDocument } from 'src/sm_client/app/common/dataservice/domain/dmDocument.model';
import { QueryBuilderConfig, QueryBuilderQueryType, QueryParamsType, QuerySourceType } from 'src/sm_client/app/components/tipBasicComponents/query-builder/query-builder.types';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { TipGridDataSource } from 'src/sm_client/app/components/tipBasicComponents/grid/gridDataSource.util';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { TipPivotGridComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-pivot-grid/tip-pivot-grid.component';
import { TipPivotGridConfig } from 'src/sm_client/app/components/tipBasicComponents/tip-pivot-grid/tip-pivot-grid.types';
import { TipGridConfigPreparationParams, TipGridColumn, TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import * as lodash from 'lodash';
import { TipPivotGridHelper } from 'src/sm_client/app/components/tipBasicComponents/tip-pivot-grid/tip-pivot-grid-helper';
import { listNullOrEmpty } from 'src/sm_client/app/utils/listUtils';
import PivotGridDataSource from 'devextreme/ui/pivot_grid/data_source';
import { CleanUpEvents, StateTransitionInfo } from '../../../baseComponent.controller';
import { NotificationService } from 'src/sm_client/app/common/notification/notification.service';
import CustomStore from 'devextreme/data/custom_store';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import dxDataGrid from 'devextreme/ui/data_grid';
import { isObjectNullOrEmpty } from 'src/sm_client/app/utils/objectUtils';
import { QueryBuilderComponent } from 'src/sm_client/app/components/tipBasicComponents/query-builder/query-builder.component';

@Component({
    templateUrl: './dmList.html',
    standalone: true,
    imports: [TipPivotGridComponent, QueryBuilderComponent, GridComponent],
    selector: 'dm-list'
})

export class DmList extends  DmProcessCommonController implements OnInit, OnDestroy, AfterViewInit  {
    qyeryButton: boolean;
    loadPivotGrid: boolean;
    // MIGRATION: StateParams replaced with any type for Angular Router compatibility
    stateParams: any;
    passedQuery: any;
    autoload: boolean;
    clickTimer: any = null;
    lastRowCLickedId: number = null;
    goingToStateWithoutSaving: string;
    
    @ViewChild('dmListGrid') dataGrid: GridComponent;
    @ViewChild(TipPivotGridComponent) pivotGridComponent: TipPivotGridComponent;
    dmListGridContainer: string;
    dmListGenericName: string;
    pivotGridContainer: string;
    pivotGridGenericName: string;
    dmListGridData: DmDocument[];
    dmListGridConfig: TipGridConfig<DmDocument>;
    queryArg: QueryBuilderConfig;
    gridHelper: GridHelper;
    gridDataSource: TipGridDataSource<DmDocument>;
    repaintGrid: boolean;

    pivotGridConfig: TipPivotGridConfig = {};
    pivotGridHelper: TipPivotGridHelper;
    pivotDataSource: PivotGridDataSource;
    selectionUpdated: boolean = false;
    dmListGridCustomStore: CustomStore;
    isGridContentReadyExecuted: boolean = false;

    constructor(domain: DmProcessDomain, tipSharedService: TipSharedService, private dmListService: DmListService, public dmProcessService: DmProcessService, notificationService: NotificationService, private router: Router) {
            super("dmList", domain, tipSharedService, dmProcessService, notificationService);
    }

    ngOnInit(): void {
        super.onInit();
        this.domain.gridStateInfo.listQueryInitiated  = false;
        this.selectionUpdated = false;
		this.domain.isPivotGridUpdated = false;
        this.dmListGridContainer = 'dmListGridContainer';
        this.dmListGenericName = this.enums.GRID_CONTAINERS_GENERIC_NAMES.DOCUMENT_MANAGMENT_LIST_GENERIC_NAME;
        this.qyeryButton = false;
        this.disObsoleteBtn(true);
        this.pivotGridContainer = this.enums.GRID_CONTAINERS_GENERIC_NAMES.DM_LIST_PIVOT_CONTAINER;
        this.pivotGridGenericName = this.enums.GRID_CONTAINERS_GENERIC_NAMES.DM_LIST_PIVOT_GENERIC_NAME;
        this.loadPivotGrid = true;
        this.stateParams = this.tipSharedService.navigationService.getCurrentParams();
        this.domain.sName = this.tipSharedService.stateInfoService.getCurrentState();
        if (this.stateParams.data) {
            this.passedQuery = this.stateParams.data.params;
            // TODO: Fix hlog usage - $log.info("passedQuery: ", this.passedQuery);
        }
        this.autoload = (this.domain.dmResults.length > 0 || this.passedQuery) ? false : true;

        this.queryArg = {
            "queryType":    'DM',
            "accessName":   '',
            "useDefault":   true,
            "autoLoad":     this.autoload,
        };

        this.dmListGridData = this.domain.dmResults;
        this.domain.currentGridResults = lodash.cloneDeep(this.dmListGridData);
        if (!this.vari) {
            this.subscribeToEventQueueService(this.tipSharedService.appDomain, 'LANGUAGE_READY', () => {
                this.vari = this.angularDataService.returnLanguage();
            });
        }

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
        this.isGridContentReadyExecuted = false;
    }

    ngOnDestroy(): void {
        if (this.domain.gridStateInfo.selectedHeaderRowIndex != null) {
			this.domain.gridStateInfo.shouldUpdateSelectionOnNextLoad = true;
		}

        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.gridHelper = new GridHelper(this.angularDataService, this.dmListGridContainer, this.dmListGenericName, this.dataGrid.getGridInstance());
        this.pivotGridHelper = new TipPivotGridHelper(this.tipSharedService.angularDataService, this.pivotGridContainer, this.pivotGridGenericName, this.pivotGridComponent.getPivotInstance());
        this.gridDataSource = new TipGridDataSource(
            this.domain.getOriginalGridData.bind(this.domain),
            this.domain.getCurrentGridResults.bind(this.domain),
            this.domain.getSelectedListRow.bind(this.domain),
            this.domain.getCurrentRecordIndex.bind(this.domain),
            this.domain.setCurrentGridResults.bind(this.domain),
            this.domain.setSelectedListRow.bind(this.domain),
            this.domain.setCurrentRecordIndex.bind(this.domain),
            );
        this.dmListGridConfig = this.listGetGridConfig();
    
        this.gridDataSource.refreshMapSource();
        this.loadListGridBasedOnPreviousActions();
    }

    loadListGridBasedOnPreviousActions(): void {
        let url = new URL(window.location.href);
        if (this.domain.shouldPerformOpenQueryOnGridLoad()) {
            this.domain.resetGridStateAfterRecordCreationForOpenQuery(this.dataGrid);
            let params = { queryType: "DM", conditions: '{}' };
            this.loadDmListGrid(params);
        } else if (url && url.searchParams && url.searchParams.get("dmsn")) {
            let dmNumber = url.searchParams.get("dmsn");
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
            "dataSource": this.dmListGridCustomStore,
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
        let gridConfig = this.dataGrid.getDefaultGridConfigWithPagination(this.prepareGetGridConfigParams());
        gridConfig.columns = this.dmListService.getListGridColumns(this.vari[0]);
        const superOnIninitialized = gridConfig.onInitialized;
		gridConfig.onInitialized = (e) => {
			superOnIninitialized(e);
		}

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            // TODO: Fix hlog usage - $log.info(`onContentReady start: ${new Date().getTime() - this.domain.startMs}`);
            e.component.beginUpdate();
            // TODO: Fix hlog usage - $log.info('onContentReady', e);
            superOnContentReady(e);
            this.isGridContentReadyExecuted = true;
            e.component.endUpdate();
            
        };

        const superOnSelectionChanged = gridConfig.onSelectionChanged;
		gridConfig.onSelectionChanged = (e) => {
            if(this.isGridContentReadyExecuted) {
                superOnSelectionChanged(e);
            }
		}

        const superOnRowClick = gridConfig.onRowClick;
        gridConfig.onRowClick = (e) => {
            superOnRowClick(e);
            // TODO: Fix hlog usage - $log.info(`onRowClick start: ${new Date().getTime() - this.domain.startMs}`);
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
                this.domain.obsoleteDis = (e.data.dmStatus == 'OBS' ? true : false || e.data.dmStatus == 'VD' ? true : false);
                this.lastRowCLickedId = e.rowIndex;
                // TODO: Fix hlog usage - $log.info(`onRowClick end: ${new Date().getTime() - this.domain.startMs}`);
            }
        };

        gridConfig.toolbar = this.gridHelper.getToolBarConfig(gridConfig.columns);
        gridConfig.toolbar.items.push(GridHelper.getRefreshConfig(this.vari[0], this.refreshData.bind(this)));
        gridConfig.toolbar.items.push(GridHelper.activatePivotGrid(this.vari[0], this.pivotGridComponent,  (() => this.openPivotGrid())));
        return gridConfig;
    }

    openPivotGrid() {		
		if(!this.domain.isPivotGridUpdated) {
			this.setPivotGridConfig();
			this.updatePivotDataSource();

			this.domain.isPivotGridUpdated = true;
		}
	}

    setPivotGridConfig(): void {
        let columns = this.buildAdditionalGridColumns();
        this.pivotGridConfig = TipPivotGridComponent.defaultPivotGridConfig();
        this.pivotGridConfig.stateStoring = this.pivotGridHelper.initGridStateStoring();
    }

    buildAdditionalGridColumns(): TipGridColumn[] {
        let dataGrid = this.dataGrid.getGridInstance();
        let columns = this.dmListService.getListGridColumns(this.vari[0]);

        let additionalColumns = GridHelper.getAdditionalGridColumns(this.vari[0], dataGrid, this.dmListGridData, columns, []);
        additionalColumns = !listNullOrEmpty(additionalColumns) ? additionalColumns : columns;
        return additionalColumns;
    }

    updatePivotDataSource(): void {
        const params: QueryBuilderQueryType = {...this.domain.lastQuery, isAllDataRequired: true, requireTotalCount: false};

        this.performDmListQuery(params, true).then((data) => {
            this.pivotDataSource = TipPivotGridComponent.makePivotGridDataSource(data.data, this.buildAdditionalGridColumns());
        });
    }

    refreshData(): void {
        if ( this.domain.lastQuery ) {
            this.queryArg.autoLoad = false;
            var params = this.domain.lastQuery;
            this.loadDmListGrid( params );
        }
    }

    setupCustomStoreForQuery(params: QueryBuilderQueryType) {
        this.dmListGridCustomStore = this.dataGrid.setupCustomStoreForQuery(this.domain['ROW_KEY'], params, (params) => this.performDmListQuery(params));
    }

    performDmListQuery(params: QueryBuilderQueryType, isPivotGridQuery: boolean = false) {
        return firstValueFrom(this.dmListService.queryDmDocument(params)).then(data => {
            this.dataGrid.getGridInstance().beginUpdate();
            if (data.message && data.messageType != "INFO") {
                this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else if (!isPivotGridQuery) {
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
                const currentPageIndex = this.dataGrid.getGridInstance().pageIndex();

                this.domain.gridStateInfo.pageData.set(currentPageIndex, data.resultList ? data.resultList : []);
                this.dataGrid.updateSelectedRowIndex(currentPageIndex);
                this.domain.setCurrentGridResults(this.domain.gridStateInfo.pageData.get(currentPageIndex));
                this.dmListGridData = data.resultList ? data.resultList as unknown as DmDocument[] : [];
                this.domain.gridSettings = {};
                this.domain.dmResults = this.dmListGridData;
                this.domain.currentGridResults = lodash.cloneDeep(this.dmListGridData);
                this.repaintGrid = true;
                this.gridDataSource.refreshMapSource();
            } 	
            this.dataGrid.getGridInstance().endUpdate();		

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
        if (this.dataGrid && this.dataGrid.getGridInstance() && !listNullOrEmpty(this.dataGrid.getGridInstance().getCombinedFilter())) {
            let loadoption = {filter: this.dataGrid.getGridInstance().getCombinedFilter()};
            params.loadOptions = this.dataGrid.extractValidLoadOptionsAsPlainObject(loadoption);
        }
        if (params) {
            params.supplierSiteCodeMap = this.userData.supplierSiteCodeMap;
            this.setupCustomStoreForQuery(params);
        }
    }

    changeSelectedRow(shouldUpdateDataGrid: boolean = false): void {
        let dataGrid = this.dataGrid.getGridInstance();
        if (dataGrid && shouldUpdateDataGrid) {
            dataGrid.selectRows([this.domain.selectedListRow], false);
            this.scrollToSelectedListRow(dataGrid, this.domain.gridStateInfo.currentPageIndex);
        }
        this.domain.obsoleteDis = (this.domain.selectedListRow.dmStatus == 'OBS' ? true : false || this.domain.selectedListRow.dmStatus == 'VD' ? true : false);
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
		this.domain.isPivotGridUpdated = false;		
		this.domain.initGridStateInfo();
        this.loadDmListGrid($event.params, $event.querySource);
    }
    
    clearDmQuery(): void {
        this.domain.qfQuery = null;
    }

    cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        var doLogout = true;
        switch (eventType) {
            case "stateChange":
                if (eventType) {
                    //Need to show warning when user wants to navigate to different screen without creating a DM - unless no dmsn then bypass because its either creating or just naving tabs
                    if (!this.domain.isFromUIConfiguration && !this.domain.saveDataDisable && this.domain.dmData.dmRecord && this.domain.dmData.dmRecord.dmsn) {
                        this.goingToStateWithoutSaving = transitionInfo.goingToState;
                        doLogout = false;
                        let warningMessage = this.getVariMessage(this.vari[0].WARN_ON_NAVIGATION);
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                            .then(response => {
                                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                    if (this.goingToStateWithoutSaving) {
                                        this.domain.saveDataDisable = true;
                                        this.domain.resetDmData();
                                        this.router.navigate([this.navigationService.getRouteForState(this.goingToStateWithoutSaving)]);
                                    }
                                }
                            });
                        return false
                    }
                }
                super.cleanup();
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
                if (!transitionInfo.goingToState.includes("dmprocess")) {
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
