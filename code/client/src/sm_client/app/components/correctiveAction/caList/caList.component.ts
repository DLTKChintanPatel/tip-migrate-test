// LINT_TAG 45F0FB1D563AFBC2C811B54FE8CAC201837BB5D89702D631E415217B5E5EC476
'use strict';
import $log from 'hlog';
import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import lodash from "lodash";
import { CorrectiveActionCommonController } from '../correctiveActionCommon.controller';
import { CorrectiveActionDomain } from '../correctiveAction.domain';
import { CorrectiveActionService } from '../correctiveAction.service';
import { TipSharedService } from '../../../sharedTools/tipSharedService.service';
import { NotificationService } from '../../../common/notification/notification.service';
import { UIRouter } from '@uirouter/core';
import { TipGridColumn, TipGridConfig, TipGridConfigPreparationParams } from '../../tipBasicComponents/grid/grid.types';
import DataSource from 'devextreme/data/data_source';
import { GridComponent } from '../../tipBasicComponents/grid/grid.component';
import { GridHelper } from '../../tipBasicComponents/grid/gridHelper.util';
import { QueryBuilderQueryType, QueryParamsType, QuerySourceType } from '../../tipBasicComponents/query-builder/query-builder.types';
import { CAListResultDTO } from '../../../common/dataservice/dto/cAListResultDTO.model';
import { firstValueFrom } from '../../../utils/observableUtils';
import dxDataGrid, { RowPreparedEvent } from 'devextreme/ui/data_grid';
import { QueryRequestDTO } from '../../../common/dataservice/dto/queryRequestDTO.model';
import { AngularDataService } from '../../../common/dataservice/angularDataService.service';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { MassReassCommForNcCaComponent } from '../../common/massReassCommForNcCaAngular/massReassCommForNcCa.component';
import { TipConditionFormatComponent } from '../../tipBasicComponents/tip-condition-format/tip-condition-format.component';
import { TipPivotGridConfig } from '../../tipBasicComponents/tip-pivot-grid/tip-pivot-grid.types';
import { TipPivotGridHelper } from '../../tipBasicComponents/tip-pivot-grid/tip-pivot-grid-helper';
import PivotGridDataSource from 'devextreme/ui/pivot_grid/data_source';
import { TipPivotGridComponent } from '../../tipBasicComponents/tip-pivot-grid/tip-pivot-grid.component';
import { listNullOrEmpty } from 'src/sm_client/app/utils/listUtils';
import { ConditionFormatColumn, ConditionFormatEvent } from '../../tipBasicComponents/tip-condition-format/tip-condition-format.types';
import { MassRecordLockRequestDTO } from 'src/sm_client/app/common/dataservice/dto/massRecordLockRequestDTO.model';
import { CaListService } from './caList.service';
import { CONDITIONAL_FORMAT_COLUMN_MAP, CONDITIONAL_FORMAT_MODULE_NAMES } from '../../tipBasicComponents/tip-condition-format/tip-condition-format.enums';
import { CaPwadmin } from 'src/sm_client/app/common/dataservice/domain/caPwadmin.model';
import { GRID_CONTAINERS_GENERIC_NAMES } from '../../common/enums-angular';
import { storeState } from 'src/sm_client/app/utils/tipUtils';
import CustomStore from 'devextreme/data/custom_store';


export interface CaProcessQueryParams extends QueryRequestDTO {
    previewQuery?: boolean;
}
@Component({
    templateUrl: './caList.html',
    selector: 'ca-list'
})
export class CaListComponent extends CorrectiveActionCommonController implements OnInit, OnDestroy, AfterViewInit {
    passedQuery: any;
    caListGridContainer: string;
    caListConfigGenericName: string;
    firstLoad: boolean;
    caListGridData: CAListResultDTO[];
    mapSource: DataSource;
    filter: any;
    sortOptions: any;
    autoload: boolean;
    addCol: { showLine?: any };
    queryArg: any;
    caListGridConfig: TipGridConfig<CAListResultDTO>;
    caListGridHelper: GridHelper;
    lastRowCLickedId: number;
    clickTimer: any;
    @ViewChild(GridComponent) caListGrid: GridComponent;
    internalUser: boolean;
    pivotGridConfig: TipPivotGridConfig = {};
    pivotGridHelper: TipPivotGridHelper;
    pivotDataSource: PivotGridDataSource;
    @ViewChild(TipPivotGridComponent) pivotGridComponent: TipPivotGridComponent;
    pivotGridContainer: string;
    pivotGridGenericName: string;
    caRowData: any;
    caPwadmin: CaPwadmin;
    paramsForRecLock: MassRecordLockRequestDTO;
    caListGridCustomStore: CustomStore;
    isGridContentReadyExecuted: boolean = false;

    massReassCommForNcCa = new LazyLoadedChildHelper<MassReassCommForNcCaComponent>();
    @ViewChild(MassReassCommForNcCaComponent) set massReassCommForNcCaInit(element: MassReassCommForNcCaComponent) {
        this.massReassCommForNcCa.componentSetter(element);
    }

    @ViewChild(TipConditionFormatComponent) conditionFormatComponent: TipConditionFormatComponent;

    constructor(private caListService: CaListService, public uiRouter: UIRouter,
        public domain: CorrectiveActionDomain, public tipSharedService: TipSharedService,
        public notificationService: NotificationService,
        public correctiveActionService: CorrectiveActionService) {
        super('caList', domain, tipSharedService, notificationService, correctiveActionService);

        if (uiRouter.globals.current.params && uiRouter.globals.current.params.data) {
            this.passedQuery = uiRouter.globals.current.params.data.params;
            $log.info("passedQuery: ", this.passedQuery);
            this.domain.showDetailed = this.passedQuery.taskPlanQuery ? true : false;
        } else if (uiRouter.globals.params) {
            let stateParams = uiRouter.globals.params;
            if (stateParams.data) {
                this.passedQuery = stateParams.data.params;
                $log.info("passedQuery: ", this.passedQuery);
                this.domain.showDetailed = this.passedQuery.taskPlanQuery ? true : false;
            }
        }

        this.caListService = caListService;
        this.caListGridContainer = 'caListGridContainer';
        this.angularDataService = tipSharedService.angularDataService;
        this.caListConfigGenericName = GRID_CONTAINERS_GENERIC_NAMES.CORRECTIVE_ACTION_LIST_GENERIC_NAME;
        this.firstLoad = true;
        this.caListGridData = [];
        this.mapSource = null;
        this.filter = null;
        this.sortOptions = null;
        this.domain.setProcessEnabled(false);
        this.internalUser = (this.userData.restrictSupplier == null ? true : false);
        $log.info("internalUser: ", this.internalUser, this.userData.suppliers.length);
        this.domain.sName = this.uiRouter.globals.current.name;
        this.domain.gridStateInfo.listQueryInitiated  = false;
		this.domain.isPivotGridUpdated = false;
        this.pivotGridContainer = GRID_CONTAINERS_GENERIC_NAMES.CA_LIST_PIVOT_CONTAINER;
        this.pivotGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.CA_LIST_PIVOT_GENERIC_NAME;
        this.isGridContentReadyExecuted = false;

        this.autoload = ((this.domain.currentGridResults && this.domain.currentGridResults.length > 0) || this.passedQuery) ? false : true;
        this.domain.setIsStateFromCaUIConfig(false);
        this.applyMenuItemAccess ();
        $log.info("autoload: ", this.autoload);

        this.addCol = {};
        this.addCol.showLine = { "val": this.domain.showDetailed === true, "display": "SHOW_LINE_DET" };

        this.queryArg = {
            "queryType": 'CA',
            "accessName": '',
            "useDefault": true,
            "loadFunction": this.loadCAList,
            "autoLoad": this.autoload,
            "ctx": this,
            "addCol": this.addCol
        };

        this.domain.currentTab = this.name;
    }

    ngOnInit(): void {
        super.onInit();
        
        this.subscribeToEventQueueService(this.domain, "CA_RECORD_CHANGED", () => {
            this.changeSelectedRow(false);
        });
        this.subscribeToEventQueueService(this.domain, "RECORD_REFRESHED", () => {
            this.refreshData();
        });
        if(this.domain.isRecordRefreshing) {
            this.refreshData();
        }

        // if (this.passedQuery) {
        //     this.loadCAList(this.passedQuery);
        //     this.passedQuery = null;
        // } else if (this.tipSharedService.stateInfoService.getPreviousState().includes("app.correctiveaction") && !this.passedQuery &&
        //     this.domain.getCurrentGridResults() && this.domain.getCurrentGridResults().length != 1) {
        //     this.refreshData();
        // } else if (this.domain.getCurrentGridResults() && this.domain.getCurrentGridResults().length > 0 && !this.passedQuery) {
        //     this.caListGridData = this.domain.getGridResults();
        //     this.mapSource = new DataSource({
        //         "store": this.caListGridData,
        //         "paginate": false
        //     });
        //     // todo : need to remove
        //     setTimeout(() => {
        //         this.updatePivotDataSource();
        //         this.setPivotGridConfig();
        //     }, 100);
        // } else {
        //     this.refreshData();
        // }

        if (this.domain.shouldPerformOpenQueryOnGridLoad()) {
            this.domain.resetGridStateAfterRecordCreationForOpenQuery(this.caListGrid);
            if (this.passedQuery) {
                this.loadCAList(this.passedQuery);
                this.passedQuery = null;
            } else if (this.tipSharedService.stateInfoService.getPreviousState().includes("app.correctiveaction") && !this.passedQuery &&
                this.domain.getCurrentGridResults() && this.domain.getCurrentGridResults().length != 1) {
                this.refreshData();
            } else if (this.domain.getCurrentGridResults() && this.domain.getCurrentGridResults().length > 0 && !this.passedQuery) {
                this.caListGridData = this.domain.getGridResults();
                this.mapSource = new DataSource({
                    "store": this.caListGridData,
                    "paginate": false
                });
                setTimeout(() => {
                    this.updatePivotDataSource();
                    this.setPivotGridConfig();
                }, 100);
            } else {
                this.refreshData();
            }
        } else if (this.passedQuery) {
            this.loadCAList(this.passedQuery);
            this.passedQuery = null;
        } else if (this.tipSharedService.stateInfoService.getPreviousState().includes("app.correctiveaction") && !this.passedQuery &&
            this.domain.getCurrentGridResults() && this.domain.getCurrentGridResults().length != 1) {
            this.refreshData();
        } else if (this.domain.getCurrentGridResults() && this.domain.getCurrentGridResults().length > 0 && !this.passedQuery) {
            this.caListGridData = this.domain.getGridResults();
            this.mapSource = new DataSource({
                "store": this.caListGridData,
                "paginate": false,
            });
            setTimeout(() => {
                this.updatePivotDataSource();
                this.setPivotGridConfig();
            }, 100);
        } else if(this.domain.lastQuery && !this.isEmptyObject(this.domain.lastQuery)){
            this.refreshData();
        }else {
            this.refreshData();
        }

        if (!listNullOrEmpty(this.domain.gridList) && this.domain.gridList[this.domain.currentCaRecordIndex] && this.domain.gridList[this.domain.currentCaRecordIndex].casn > 0) {
            //Check the lock status
            this.checkRecordLockStatus(this.domain.gridList[this.domain.currentCaRecordIndex].casn);
        }
    }

    ngOnDestroy(): void {
        if (this.domain.gridStateInfo.selectedHeaderRowIndex != null) {
			this.domain.gridStateInfo.shouldUpdateSelectionOnNextLoad = true;
		}
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.caListGridHelper = new GridHelper(this.angularDataService, this.caListGridContainer, this.caListConfigGenericName, this.caListGrid.getGridInstance());
        if (this.vari) {
            this.domain.pwadminLoaded.then(()=>{
                this.caListGridConfig = this.getListGridConfig(this.vari);
            });
        } else {
            this.subscribeToEventQueueService(this.tipSharedService.appDomain, 'LANGUAGE_READY', () => {
                this.vari = this.angularDataService.returnLanguage();
                this.domain.pwadminLoaded.then(()=>{
                    this.caListGridConfig = this.getListGridConfig(this.vari);
                });
            });
        }

        this.pivotGridHelper = new TipPivotGridHelper(this.tipSharedService.angularDataService, this.pivotGridContainer, this.pivotGridGenericName, this.pivotGridComponent.getPivotInstance());
        this.activate();
        this.conditionFormatComponent.setupConditionFormat();
    }

    refreshData() {
        if (this.domain.query) {
            this.queryArg.autoLoad = false;
            var params = this.domain.query;
            this.loadCAList(params);
        }
    }

    isEmptyObject(obj) {
        return (obj && (Object.keys(obj).length === 0));
    }


    applyMenuItemAccess() {
        this.domain.userHasEditAccess = false;
        if (this.getUserCanViewPage(this, this.userData.menuAccessMap.CAfrmCaProcess1)) {
            if (this.getUserHasEditAccess(this, this.userData.menuAccessMap.CAfrmCaProcess1)) {
                this.domain.userHasEditAccess = true;
            }
        } else {
            this.warningMessage = this.vari[0].NOT_AUTHORIZED_CA_NEW;
            this.tipSharedService.uiRouter.stateService.go('error', { "data": this.warningMessage });
        }
    }

    dummyQuery() {
        const params = { "queryType": "CA", "conditions": "{\"relation\":\"AND\",\"conditions\":[{\"columnValue\":53,\"operationValue\":\"6\"}]}", "showLine": false, "supplierSiteCodeMap": {} };
        this.loadCAList(params);
    }

    prepareGetGridConfigParams(): TipGridConfigPreparationParams {
        return {
            "isListGrid": true,
            "dataSource": this.caListGridCustomStore,
            "gridContainer": this.caListGridContainer,
            "gridHelper": this.caListGridHelper,
            "performTaskAfterQueryFunc": () => this.buildAdditionalGridColumns(),
            "onHeaderSelectionChangedFunc": (data, navigateToRecord) => this.listGridSelect(data, navigateToRecord),
            "isMultiSelect": true
        } as TipGridConfigPreparationParams;
    }

    listGridSelect(rowData: CAListResultDTO, navigateToPage: boolean): void {
        this.domain.currentCaRecordIndex = this.domain.gridStateInfo.selectedHeaderRowIndex;
        this.domain.setSelectedListRow({ ...rowData });
        this.changeSelectedRow(false);
    }

    getListGridConfig(vari) {
        let self = this;
        let gridConfig = this.caListGrid.getDefaultGridConfigWithPagination(this.prepareGetGridConfigParams());
        gridConfig.columns = this.caListService.getListGridColumns(vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.editing = {
            "mode": 'row',
            'allowUpdating': false,
            // 'allowDeleting': false,
            // 'allowAdding': false,
        };
        gridConfig.export = {
            "enabled": this.domain.getCaPwadmin()?.alwProcessGridExport == 'T',
            "allowExportSelectedData": this.domain.getCaPwadmin()?.alwProcessGridExport == 'T'
        };
        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = (columns) => {
            superCustomizeColumns(columns);
            let detailedColumns = self.caListService.getDetailedPartListGridColumns(vari[0]);
            if (columns) {
                for (let column of columns) {
                    for (let detailedColumn of detailedColumns) {
                        if (column['dataField'] == detailedColumn.dataField) {
                            column['visible'] = self.domain.showDetailed;
                            break;
                        }
                    }
                }
            }

        };

        
        // gridConfig.scrolling.rowRenderingMode = 'virtual';
        gridConfig.height = 500;

        const superOnIninitialized = gridConfig.onInitialized;
		gridConfig.onInitialized = (e) => {
			superOnIninitialized(e);
		}
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info(`onContentReady start: ${new Date().getTime() - this.domain.startMs}`);
            e.component.beginUpdate();
            superOnContentReady(e);

            $log.info('onContentReady', e);
            var dataGrid = e.component;
            if (self.domain.getCurrentGridResults() && self.domain.getCurrentGridResults().length > 0 && self.firstLoad && dataGrid.pageSize() != 0) {
                self.firstLoad = false;
                // self.filter = dataGrid.getCombinedFilter();
                // $log.info('filter', self.filter);
                // self.sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;
                dataGrid.option("paging.pageIndex", 0);
                var lastSelectedRow = self.domain.getSelectedListRow();
                var keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && lastSelectedRow == null) {
                    e.component.selectRowsByIndexes([0]);
                    if (e.component.getSelectedRowsData()[0]) {
                        self.domain.setSelectedListRow(e.component.getSelectedRowsData()[0]);
                        self.caRowData = e.component.getSelectedRowsData()[0];
                        self.caRowData.isCaViewOnly = true;
                        let defer = self.getCA(self.caRowData);
                        defer.then(data => {
                            if (!data?.message || data.messageType === 'INFO') {
                                super.updateDomainData(data);
                            }

                            self.caRowData.isCaViewOnly = false;
                            self.setCaTypeAllowEdit();
                        });
                    }
                } else if (lastSelectedRow) {
                    self.changeSelectedRow(false);
                    this.setCurrentRecord(lastSelectedRow);
                }

                // if (self.mapSource) {
                //     self.mapSource.filter(self.filter ? self.filter : null);
                //     self.mapSource.sort(self.sortOptions ? self.sortOptions : null);
                //     self.domain.setCurrentGridResults(self.mapSource.store() ? (this.mapSource.store() as any)._array.slice() : []);

                //     let self_ = this;
                //     if (self.filter || self.sortOptions) {
                //         self_.mapSource.load()
                //             .then(function (items) {
                //                 $log.info('My filtered datasource', items);
                //                 self_.domain.setCurrentGridResults(items);
                //                 if (!self_.domain.selectedListRow || self_.domain.currentGridResults.indexOf(self_.domain.selectedListRow) < 0) {
                //                     self_.domain.currentCaRecordIndex = 0;
                //                     self_.domain.selectedListRow = self_.domain.currentGridResults[0];
                //                 }
                //                 self_.changeSelectedRow();
                //             });
                //     }
                // }
            }

            // if (self.domain.getCurrentGridResults() && self.domain.getCurrentGridResults().length > 0) {
            //     let newFilter = dataGrid.getCombinedFilter();
            //     $log.info('filter', newFilter);
            //     let newSortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;
            //     if (JSON.stringify(newFilter) !== JSON.stringify(self.filter) || JSON.stringify(newSortOptions) !== JSON.stringify(self.sortOptions)) {
            //         self.sortOptions = newSortOptions;
            //         self.filter = newFilter;

            //         if (self.mapSource) {
            //             self.mapSource.filter(self.filter ? self.filter : null);
            //             self.mapSource.sort(self.sortOptions ? self.sortOptions : null);

            //             self.domain.setCurrentGridResults(self.mapSource.store() ? (this.mapSource.store() as any)._array.slice() : []);
            //             let self_ = this;
            //             if (newFilter || newSortOptions) {
            //                 self_.mapSource.load()
            //                     .then(function (items) {
            //                         $log.info('My filtered datasource', items);
            //                         self.domain.setCurrentGridResults(items);
            //                         // if ( !self_.firstLoad ) {
            //                         //     self_.domain.currentCaRecordIndex = 0;
            //                         //     self_.setRecord( ( self_.domain.getCurrentGridResults()[self_.domain.currentCaRecordIndex] ), self_.parentScope );
            //                         //     self.changeSelectedRow();
            //                         // } else {
            //                         //     self_.firstLoad = false;
            //                         // }
            //                     });
            //             }
            //         }
            //     }
            // }
            this.isGridContentReadyExecuted = true;
            e.component.endUpdate();
            storeState(e.component, this.domain.setGridSetting.bind(this.domain));
            $log.info(`onContentReady end: ${new Date().getTime() - this.domain.startMs}`);
        };
        const superOnSelectionChanged = gridConfig.onSelectionChanged;
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            if(this.isGridContentReadyExecuted){
                superOnSelectionChanged(e);
            }
            // //Unlock ca record unselected row
            // if (e.currentDeselectedRowKeys.length > 0) {
            //     //Unlock ca record unselected row
            //     super.unlockCa(e.currentDeselectedRowKeys[0].casn, true);
            // }
            // this.domain.allSelectedListRows = e.selectedRowsData;
        };

        // gridConfig.onRowClick = (e) => {
        //     if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
        //         $log.info('onRowClick', e);
        //         // standard gridDoubleClick doesn't work, as we need both single & double click.
        //         // the only difference is whether or not we navigate to the new page
        //         if ((self.clickTimer && self.lastRowCLickedId === e.rowIndex)) {
        //             $log.info("rowIndex: ", e.rowIndex);
        //             clearTimeout(self.clickTimer);
        //             self.clickTimer = null;
        //             self.lastRowCLickedId = e.rowIndex;
        //             self.getDataAndGo(e.data);
        //         } else {
        //             self.lastRowCLickedId = e.rowIndex;
        //             $log.info("lastRowCLickedId: ", self.lastRowCLickedId);
        //             self.clickTimer = setTimeout(function () {
        //                 //single click
        //                 $log.info("single");
        //                 if (e.data) {
        //                     self.domain.setSelectedListRow(e.data);
        //                     self.domain.currentCaRecordIndex = self.domain.currentGridResults.indexOf(e.data);
        //                     self.caRowData = e.data;
        //                     self.caRowData.isCaViewOnly = true;
        //                     let defer = self.getCA(self.caRowData, true);
        //                     defer.then(data => {
        //                         if (!data?.message || data.messageType === 'INFO') {
        //                             self.updateDomainData(data);
        //                         }

        //                         self.caRowData.isCaViewOnly = false;
        //                         self.setCaTypeAllowEdit();
        //                     });
        //                     self.changeSelectedRow(false);
        //                 }
        //             }, 400);
        //         }
        //         self.lastRowCLickedId = e.rowIndex;
        //     }
        // };
        // gridConfig.onRowPrepared = (e) => {
        //     $log.info('onRowPrepared', e);
        //     if (e.rowType == 'data') {
        //         self.formatRows(e);
        //     }
        // };



        gridConfig.toolbar = this.caListGridHelper.getToolBarConfig(gridConfig.columns);
        gridConfig.toolbar.items.push(GridHelper.getRefreshConfig(this.vari[0], this.refreshData.bind(this)));
        gridConfig.toolbar.items.unshift(GridHelper.getConditionFormatConfig(this.vari[0], this.openConditionalFormattingModal.bind(this)));
        gridConfig.toolbar.items.push(GridHelper.activatePivotGrid(this.vari[0], this.pivotGridComponent, (() => this.openPivotGrid())));
        
        return gridConfig;
    }

    openPivotGrid() {		
		if(!this.domain.isPivotGridUpdated) {
			this.setPivotGridConfig();
			this.updatePivotDataSource();

			this.domain.isPivotGridUpdated = true;
		}
	}

    openConditionalFormattingModal() {
        this.conditionFormatComponent.openConditionFormat();
    }

    queryCa($event: QueryParamsType): void {
        this.loadCAList($event.params, $event.querySource);
    }

    clearCaQuery(): void {
        this.domain.qfQuery = null;
    }

    loadCAList(params: QueryBuilderQueryType, qsource?: QuerySourceType) {
        this.domain.gridStateInfo.listQueryInitiated = true;
		this.domain.isPivotGridUpdated = false;		
		this.domain.initGridStateInfo();
        if (qsource == 'QF') {
            this.domain.qfQuery = lodash.cloneDeep(params);
        }
        this.domain.currentCaRecordIndex = 0;
        this.domain.query = params;
        params.supplierSiteCodeMap = this.userData.supplierSiteCodeMap;
        $log.info(`queryCAList start: ${new Date().getTime() - this.domain.startMs}`);
        if (this.caListGrid && this.caListGrid.getGridInstance() && !listNullOrEmpty(this.caListGrid.getGridInstance().getCombinedFilter())) {
            let loadoption = {filter: this.caListGrid.getGridInstance().getCombinedFilter()};
            params.loadOptions = this.caListGrid.extractValidLoadOptionsAsPlainObject(loadoption);
        }
        if (params) {
            this.setupCustomStoreForQuery(params);
        }
    }

    setupCustomStoreForQuery(params: QueryBuilderQueryType) {
        this.caListGridCustomStore = this.caListGrid.setupCustomStoreForQuery("casn", params, (params) => this.performCaListQuery(params));
        console.log(this.caListGridCustomStore);
    }

    performCaListQuery(params: QueryBuilderQueryType, isPivotGridQuery: boolean = false){
        return firstValueFrom(this.tipSharedService.angularDataService.queryCAList(params))
            .then(data => {
                $log.info(`queryCAList received: ${new Date().getTime() - this.domain.startMs}`);
                $log.info('loadCAList Received: ', data);
                if (data.body.message && data.body.messageType != "INFO") {
                    this.showWarningMessage(data.body.message);
                } else if(!isPivotGridQuery){
                    if (data.body.message) {
                        this.showWarningMessage(data.body.message);
                    }
                    const currentPageIndex = this.caListGrid.getGridInstance().pageIndex();
				    this.domain.gridStateInfo.pageData.set(currentPageIndex, data.body.caresponseDTO ? data.body.caresponseDTO : []);
                    this.caListGrid.updateSelectedRowIndex(currentPageIndex);
                    this.domain.showDetailed = params.showLine;
                    //this.pivotGridConfig = {};
                    $log.info("loadCAList.messageType: " + data.body.messageType);
                    this.caListGridData = data.body.caresponseDTO ? data.body.caresponseDTO : [];
                    this.updateDateGridColumnsToMapSource();
                    //this.updatePivotDataSource();
                    this.domain.setSelectedListRow(null);
                    this.caPwadmin = data.body.caPwadmin;
                    this.domain.setCaPwadmin(this.caPwadmin);
                    this.mapSource = new DataSource({
                        "store": this.caListGridData,
                        "paginate": false
                    });
                    this.firstLoad = true;
                    this.domain.setCurrentGridResults(this.caListGridData);
                    this.domain.setGridResults(this.caListGridData);
                    if (this.caListGridData && params.previewQuery != true) {
                        this.domain.currentCaRecordIndex = 0;
                        this.domain.setSelectedListRow(this.caListGridData[0]);
                        if (this.caListGridData.length == 1) {
                            this.getDataAndGo(this.domain.getSelectedListRow());
                        }
                    }

                    this.domain.lastQuery = params;

                     return Promise.resolve({
                        "data": data.body.caresponseDTO ?? [],
                        "totalCount": data.body.totalCount ?? 0
                    });
                

                    // setTimeout(() => {
                    //     this.setPivotGridConfig();
                    // }, 100);
                    // this.setGridOptions();
                }
            }).catch(err => {
                this.tipSharedService.messageDialogBoxService.show(err, this.enums.MESSAGE_DIALOG_BOX.OK);
                return Promise.resolve({
                    "data":       [],
                    "totalCount": 0
                });
		});
    }

    setPivotGridConfig(): void {
        this.pivotGridConfig = TipPivotGridComponent.defaultPivotGridConfig();
        this.pivotGridConfig.stateStoring = this.pivotGridHelper.initGridStateStoring();
    }

    buildAdditionalGridColumns() {
        let dataGrid = this.caListGrid.getGridInstance();
        let columns = this.caListService.getListGridColumns(this.vari[0]);

        let additionalColumns = GridHelper.getAdditionalGridColumns(this.vari[0], dataGrid, this.caListGridData, columns, []);
        additionalColumns = !listNullOrEmpty(additionalColumns) ? additionalColumns : columns;
        return additionalColumns;
    }

    updatePivotDataSource() {
        const params: QueryBuilderQueryType = {...this.domain.lastQuery, isAllDataRequired: true, requireTotalCount: false};
		this.performCaListQuery(params, true).then((data) => {
			this.pivotDataSource = TipPivotGridComponent.makePivotGridDataSource(data.data, this.buildAdditionalGridColumns());
		})
    }

    getDataAndGo(source) {
        this.getCA(source).then(data => {
            $log.info('Received Selected Row Data: ', data);
            if (data?.message && data.messageType === 'ERROR') {
                this.uiRouter.stateService.go('error', { "data": data.message });
            } else {
                if (data) {
                    this.domain.currentCaRecordIndex = this.domain.currentGridResults.indexOf(source);
                    this.domain.setSelectedListRow(this.domain.currentGridResults[this.domain.currentCaRecordIndex]);
                    super.updateDomainData(data);
                    // this.domain.setDomainData( data );
                    if(!this.domain.isRecordRefreshing) {
                        this.navigateToIdentificationTab(data.caResults);
                    }
                    this.domain.isRecordRefreshing = false;
                }
            }
        });
    }

    //**Get all the data to process CA and store into domain for use in another tabs*/
    getCA(rowData?: any, hideLoadPanel?: boolean) {
        return firstValueFrom(this.caListService.getCaData(rowData, hideLoadPanel));
    }


    changeSelectedRow(shouldUpdateDatagrid: boolean = false) {
        let dataGrid = this.caListGrid.getGridInstance();
        const allSelectedRows = this.domain.getAllSelectedListRows();
        if (dataGrid && shouldUpdateDatagrid) {
            if (allSelectedRows && allSelectedRows.length > 1) {
                dataGrid.selectRows(allSelectedRows, false);
            } else {
                dataGrid.selectRows([this.domain.getSelectedListRow()], false);
            }
            this.scrollToSelectedListRow(dataGrid, this.domain.gridStateInfo.currentPageIndex);
        }
    }

    scrollToSelectedListRow(dataGrid: dxDataGrid, rowIndex: number) {
        if (rowIndex >= 0) {
            let pgSize = dataGrid.pageSize();
            let pageIndex = Math.floor(rowIndex / pgSize);
            if (pageIndex !== dataGrid.pageIndex()) {
                dataGrid.pageIndex(pageIndex);
            }
        }
    }

    updateDateGridColumnsToMapSource() {
        var datagrid = this.caListGrid.getGridInstance();
        var columnCount = datagrid.columnCount();
        var dateFields = [];

        for (var i = 0; i < columnCount; i++) {
            var column = datagrid.columnOption(i);
            if (column.dataType && (column.dataType == 'datetime' || column.dataType == 'date')) {
                dateFields.push(column['dataField']);
            }
        }

        for (var j = 0; j < this.caListGridData.length; j++) {
            for (var k = 0; k < dateFields.length; k++) {
                if (this.caListGridData[j][dateFields[k]]) {
                    this.caListGridData[j][dateFields[k]] = new Date(this.caListGridData[j][dateFields[k]]);
                }
            }
        }
    }

    queryData(queryParams: QueryParamsType) {
        this.loadCAList(queryParams.params);
    }

    openMassCommentReass(): void {
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            let allSelectRows = this.caListGrid.getGridInstance().getSelectedRowsData();
            let selectRows = this.arrayUnique(allSelectRows);
            if (!listNullOrEmpty(selectRows)) {
                let selectedRowData = [];
                this.paramsForRecLock = {
                    "recordLokingList": [],
                    "operationType": "LOCK"
                };
                let recListForLockingRecord = [];
                for (let i = 0; i < selectRows.length; i++) {
                    let rec = {
                        "caNumber": selectRows[i].canumber,
                        "casn": selectRows[i].casn,
                        "caStatus": selectRows[i].caStatus,
                        "businessUnit": selectRows[i].businessUnit,
                        "caWhoResp": selectRows[i].caWhoResp
                    };
                    let rec2 = {
                        "lockSN": selectRows[i].casn,
                        "moduleCode": "CA",
                        "businessUnit": selectRows[i].businessUnit,
                        "loginId": this.userData.loginId
                    };
                    selectedRowData.push(rec);
                    recListForLockingRecord.push(rec2);
                }
                this.paramsForRecLock.recordLokingList = recListForLockingRecord;
                this.caListService.massLockRecords(this.paramsForRecLock);
                this.massReassCommForNcCa.loadComponent().then(element => {
                    element.openMassReassCommForNcCa("CA", selectedRowData);
                });
            }
        }, 0);
    }

    arrayUnique(arr: any[]): any[] {
        return arr.filter((item, index) => arr.indexOf(item) >= index);
    }

    cancelMassReassComm() {
        this.paramsForRecLock.operationType = "UNLOCK";
        this.angularDataService.massLockRecords(this.paramsForRecLock);
    }

    massCommentsReassignEnable(): boolean {
        if (this.domain.getCaPwadmin() && this.domain.getCaPwadmin().allowMassComments == 'T') {
            return true;
        }
        return false;
    }

    formatRows(e: RowPreparedEvent<CAListResultDTO>) {
        let conditionalFormatMap: Map<string, ConditionFormatColumn> = CONDITIONAL_FORMAT_COLUMN_MAP.get(CONDITIONAL_FORMAT_MODULE_NAMES.CORRECTIVE_ACTION);
        let getterMap: Map<string, Function> = new Map();
        getterMap.set(conditionalFormatMap.get("caNextEscDate").columnValue, (data) => data.nextEscDate);
        getterMap.set(conditionalFormatMap.get("caPriority").columnValue, (data) => data.caPriority);
        getterMap.set(conditionalFormatMap.get("caStatus").columnValue, (data) => data.caStatus);
        this.conditionFormatComponent.formatGridRows(e, getterMap, CONDITIONAL_FORMAT_MODULE_NAMES.CORRECTIVE_ACTION);
    }

    formatConditionsUpdated(e: ConditionFormatEvent) {
        this.caListGrid.getGridInstance().refresh();
    }
}
