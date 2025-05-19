import $log from 'hlog';
import { OnInit, OnDestroy, AfterViewInit, ViewChild, Component } from '@angular/core';
import { DmProcessCommonController } from '../dmProcessCommon.controller';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { DmProcessDomain } from '../dmProcess.domain';
import { DmListService } from './dmList.service';
import { DmProcessService } from '../dmProcess.service';
import { StateParams } from '@uirouter/core';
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

@Component({
    templateUrl: './dmList.html',
    selector: 'dm-list'
})

export class DmList extends  DmProcessCommonController implements OnInit, OnDestroy, AfterViewInit  {
    qyeryButton: boolean;
    loadPivotGrid: boolean;
    stateParams: StateParams;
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
    isGridContentReadyExecuted: boolean = false; //Prevent triggering onSelectionChanged before grid is ready.
    dmListGridCustomStore: CustomStore;

    constructor(domain: DmProcessDomain, tipSharedService: TipSharedService, 
        private dmListService: DmListService, public dmProcessService: DmProcessService, notificationService: NotificationService) {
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
        this.stateParams = this.tipSharedService.uiRouter.globals.params;
        this.domain.sName = this.tipSharedService.uiRouter.globals.current.name;
        if (this.stateParams.data) {
            this.passedQuery = this.stateParams.data.params;
            $log.info("passedQuery: ", this.passedQuery);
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
        this.isGridContentReadyExecuted = false;
        super.recordLockCheck();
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
        // this.updatePivotDataSource();
        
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
        // gridConfig.wordWrapEnabled = true;
        // gridConfig.editing = {
        //     "mode": 'row'
        // };

        // gridConfig.scrolling = {
        //     "mode": 'virtual'
        // };
        // gridConfig.paging = {
        //     "enabled":  false,
        //     "pageSize": 5
        // };
        // gridConfig.height = 500;

        // gridConfig.columnAutoWidth = true;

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

            // this.gridDataSource.initializeSelectionOnContentReady(e.component, { //TO DO
            //     forceSelection: true,
            //     changeRecordSelection: this.changeSelectedRowAndDoOtherTask.bind(this),
            // })
            // this.gridDataSource.applyFilterAndSortingChanges(e.component, {
            //     changeRecordSelection: this.changeSelectedRowAndDoOtherTask.bind(this),
            // });
            // if (this.repaintGrid) { // grid isn't always loading showing all data
            //     this.repaintGrid = false;
            //     e.component.repaint();
            // }

            // this.gridDataSource.storeState(e.component, this.domain.setGridSetting.bind(this.domain));
            e.component.endUpdate();
            // $log.info(`onContentReady end: ${new Date().getTime() - this.domain.startMs}`);
        };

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
                this.domain.obsoleteDis = (e.data.dmStatus == 'OBS' ? true : false || e.data.dmStatus == 'VD' ? true : false);
                this.lastRowCLickedId = e.rowIndex;
                $log.info(`onRowClick end: ${new Date().getTime() - this.domain.startMs}`);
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
        // this.pivotDataSource = TipPivotGridComponent.makePivotGridDataSource(this.dmListGridData,
        //     this.buildAdditionalGridColumns());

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
                // this.domain.pwAdmin = data.dmPwadmin;
                // this.pwAdmin = data.dmPwadmin;
                // this.ncRowData = null;
                // this.needRefreshForFormatting = true;
                // if(!lodash.size(this.domain.getNcList())) {
                //     this.domain.setNcData({});
                // } 

                this.dmListGridData = data.resultList ? data.resultList as unknown as DmDocument[] : [];
                this.domain.gridSettings = {};
                // this.clearGridSelection();
                this.domain.dmResults = this.dmListGridData;
                this.domain.currentGridResults = lodash.cloneDeep(this.dmListGridData);
                this.repaintGrid = true;
                this.gridDataSource.refreshMapSource();

                // this.domain.listGridLoadModule = this.getCurrentModule(this.tipSharedService.stateInfoService.getCurrentState());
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
        // if (params) {
        //     $log.info(`queryDmDocument start: ${new Date().getTime() - this.domain.startMs}`);
        //     this.dmListService.queryDmDocument(params)
        //         .subscribe(data => {
        //             $log.info(`queryDmDocument received: ${new Date().getTime() - this.domain.startMs}`);
        //             $log.info('loadDmListGrid Received: ', data);
        //             this.dataGrid.getGridInstance().beginUpdate();
        //             this.pivotGridConfig = {};
        //             this.loadPivotGrid = false;
        //             if (data.message && data.messageType != "INFO") {
        //                 this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
        //             } else {
        //                 if (data.message) {
        //                     this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
        //                 }
        //                 this.dmListGridData = data.resultList ? data.resultList as unknown as DmDocument[] : [];
        //                 this.domain.gridSettings = {};
        //                 // this.updatePivotDataSource();
        //                 this.clearGridSelection();
        //                 this.domain.dmResults = this.dmListGridData;
        //                 this.domain.currentGridResults = lodash.cloneDeep(this.dmListGridData);
        //                 this.repaintGrid = true;
        //                 this.gridDataSource.refreshMapSource();
        //                 if (data.resultList && data.resultList.length == 1) {
        //                     //this.listGridSelect(data.resultList[0]);
        //                 }
        //                 setTimeout(() => {
        //                     this.loadPivotGrid = true;
        //                     this.setPivotGridConfig();
        //                 }, 100);
        //             }
        //             this.dataGrid.getGridInstance().endUpdate();
        //             $log.info('RESULTS: ', data);
        //         });
        // }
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

    // changeSelectedRowAndDoOtherTask() {
    //     this.changeSelectedRow();
    //     this.listGridSelect(this.domain.selectedListRow, false, true);
    //     this.domain.obsoleteDis = (this.domain.selectedListRow.dmStatus == 'OBS' ? true : false || this.domain.selectedListRow.dmStatus == 'VD' ? true : false);

    // }
    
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
        $log.info("cleanup eventType =" + eventType);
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
                                        this.uiRouter.stateService.go(this.goingToStateWithoutSaving, {});
                                    }
                                }
                            });
                        return false
                    }
                }
                super.cleanup();
                $log.info("goingtostate=", transitionInfo.goingToState);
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
