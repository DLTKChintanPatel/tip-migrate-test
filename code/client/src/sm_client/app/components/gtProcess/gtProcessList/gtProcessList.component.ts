// LINT_TAG C64DAFD216DCEC47A8C2E92EB91732C6BAE4494C24E503281668A24E4ADB60B3
'use strict';

import $log from 'hlog';
import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { GtProcessCommonController } from "../gtProcessCommon.controller";
import { GtProcessListService } from "./gtProcessList.service";
import { GtProcessDomain } from "../gtProcess.domain";
import { GtProcessService } from "../gtProcess.service";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { GRID_CONTAINERS_GENERIC_NAMES, gtCalibrationChoice, gtPmChoice, gtPmType, gtProcessChoice } from "../../common/enums-angular";
import { TipGridColumn, TipGridConfig, TipGridConfigPreparationParams } from '../../tipBasicComponents/grid/grid.types';
import lodash from 'lodash';
import { GridHelper } from '../../tipBasicComponents/grid/gridHelper.util';
import { TipGridDataSource } from '../../tipBasicComponents/grid/gridDataSource.util';
import { GridComponent } from '../../tipBasicComponents/grid/grid.component';
import { AcGtAccess } from 'src/sm_client/app/common/dataservice/domain/acGtAccess.model';
import { BaseRequestDTO } from 'src/sm_client/app/common/dataservice/dto/baseRequestDTO.model';
import { Subscription } from 'rxjs';
import dxDataGrid from 'devextreme/ui/data_grid';
import { listNullOrEmpty } from 'src/sm_client/app/utils/listUtils';
import { TipPivotGridComponent } from '../../tipBasicComponents/tip-pivot-grid/tip-pivot-grid.component';
import PivotGridDataSource from 'devextreme/ui/pivot_grid/data_source';
import { hideModal, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { frmtDateToDate } from 'src/sm_client/app/utils/dateUtils';
import { CleanUpEvents, StateTransitionInfo } from '../../baseComponent.controller';
import { GtProcessItemDTO } from 'src/sm_client/app/common/dataservice/dto/gtProcessItemDTO.model';
import { QueryBuilderConfig, QueryBuilderField, QueryBuilderQueryType, QueryParamsType, QuerySourceType } from '../../tipBasicComponents/query-builder/query-builder.types';
import { NotificationService } from 'src/sm_client/app/common/notification/notification.service';
import DataSource from 'devextreme/data/data_source';
import CustomStore from 'devextreme/data/custom_store';
import { TipPaginatedGridStateInfo } from '../../tipBasicComponents/grid/grid.types';
import { GtProcessRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtProcessRequestDTO.model';
import { RecordLockingRequestDTO } from 'src/sm_client/app/common/dataservice/dto/recordLockingRequestDTO.model';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import { map } from 'rxjs/operators';
import { isNullOrUndefined } from 'src/sm_client/app/utils/objectUtils';

@Component({
    selector: 'gt-process-list',
    templateUrl: './gtProcessList.html',
})

export class GtProcessListComponent extends GtProcessCommonController implements OnInit, OnDestroy, AfterViewInit {
    gtProcessGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    gtProcessGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    gtTypeList: string[];
    stockroomList: string[];
    gtype: string;
    stockRoom: string;
    addCol: {[key: string]: QueryBuilderField;};
    queryArg: QueryBuilderConfig;
    gtProcessGridConfig: TipGridConfig<GtProcessItemDTO>;
    gtProcessGridHelper: GridHelper;
    @ViewChild(GridComponent) gtProcessDataGrid: GridComponent;
    gtStockRoomListWithDups: AcGtAccess[];
    stockRoomMap: {[key: string]: number[]};
    gtStockRoomList: AcGtAccess[];
    pivotDataSource: PivotGridDataSource;
    clickTimer: any;
    lastRowCLickedId: number;
    gtProcessListGridCustomStore: CustomStore;
    needRefreshForFormatting: boolean;
    warningMessage: string;
    isGridContentReadyExecuted: boolean;

    constructor ( public gtProcessListService: GtProcessListService, public gtProcessService: GtProcessService,
        public domain: GtProcessDomain, public tipSharedService: TipSharedService, public notificationService: NotificationService) {
        super("gtProcessList", tipSharedService.angularDataService, tipSharedService.uiRouter, tipSharedService, gtProcessService, domain, notificationService);
    }

    ngOnInit(): void {
        super.onInit();
        
        // Initialize pagination
        this.domain.gridStateInfo.listQueryInitiated = false;
        
        this.gtProcessGridContainer = GRID_CONTAINERS_GENERIC_NAMES.GT_PROCESS_LIST_GRID_CONTAINER;
        this.gtProcessGenericName = GRID_CONTAINERS_GENERIC_NAMES.GT_PROCESS_LIST_GENERIC_NAME;

        this.gtTypeList = [ '' ];
        this.stockroomList = [ '' ];

        this.addCol = {};
        this.addCol.gtTypeStockroom = {
            "display":        true,
            "gtType":         this.domain.gtData.gtype,
            "stockroom":      this.domain.gtData.stockroom,
            "gtTypeList":     this.gtTypeList,
            "stockroomList":  this.stockroomList,
            "gtTypeLabel":    'GTYPE',
            "stockroomLabel": 'STOCK_ROOM'
        };
        this.addCol.active = {
            "display": 'ACTIVE',
            "val":     true
        };
        this.addCol.scheduledAssetsOnly = {
            "display": true,
            "label":   'SCHEDULED_ASSETS_ONLY',
            "val":     this.domain.previousQueryScheduleAssetOnly
        };

        this.queryArg = {
            "queryType":    'GT_PR',
            "accessName":   '',
            "useDefault":   true,
            "autoLoad":     (!lodash.isEmpty(this.domain.gtProcessListGridData) ? false : true),
            "addCol":       this.addCol,
            "disableQuickFind": false
        };

        var self = this;

        this.subscribeToEventQueueService(this.domain, 'GT_PROCESS_CHANGED', () => {
            this.changeSelectedRow();
        });

        this.subscribeToEventQueueService(this.domain, 'SEND_QB_PREP', () => {
            $log.info("Broadcast for prep_querybuilder");
            this.domain.dispatchEvent('PREP_QUERYBUILDER', this.queryArg); // TODO: no declarations for PREP_QUERYBUILDER
        })


        $log.info("gtProcessListController userData: ", this.userData);

        this.initialization();

        this.getStockRoomLocation();

        this.subscribeToEventQueueService(this.domain, "RECORD_REFRESHED", () => {
            this.refreshData();
         });
         if(this.domain.isRecordRefreshing) {
             this.refreshData();
         }
    }
    
     ngOnDestroy(): void {
		if (this.domain.gridStateInfo.selectedHeaderRowIndex != null) {
			this.domain.gridStateInfo.shouldUpdateSelectionOnNextLoad = true;
		}

        super.onDestroy();
    }
    ngAfterViewInit(): void {
        this.domain.gtProcessDataGrid = this.gtProcessDataGrid;
        this.gtProcessGridHelper = new GridHelper(this.tipSharedService.angularDataService, this.gtProcessGridContainer, this.gtProcessGenericName, this.gtProcessDataGrid.getGridInstance());
        this.gtProcessGridConfig = this.getGridConfig();
        
        // Setup grid based on previous navigation state 
        this.setupGrid();
        
        if(!isNullOrUndefined(this.domain.currentGtGridResults[this.domain.currentGtRecordIndex])) {
            this.checkRecordLockStatusForRefreshingList(this.domain.currentGtGridResults[this.domain.currentGtRecordIndex].gtsn);
        }
    }

    setupGrid(): void {
        // Handle grid loading when coming back from different tabs 
        if (this.domain.shouldPerformOpenQueryOnGridLoad()) {
            this.domain.resetGridStateAfterRecordCreationForOpenQuery(this.gtProcessDataGrid);
            this.loadGTProcessGrid({}, 'QF');
        } else if (this.domain.isRecordRefreshing) {
            this.refreshData();
            this.domain.isRecordRefreshing = false;
        } else if (this.domain.lastQuery && !this.domain.isRecordRefreshing) {
            this.queryArg.autoLoad = false;
            this.loadGTProcessGrid(this.domain.lastQuery, 'QF');
        }
    }

    initialization(): void {
        super.initialize();
        this.updatePwAdminForGt().then(() =>{
            if ( this.domain.gtData && this.domain.gtData.gtPwadmin) {
                this.initialLoad();
            } else {
                this.clearChoices();
            }
        });
    }

    initialLoad(): void {
        $log.info("initialLoad");
        this.buildProcessChoices();
        if (this.domain.gtData.gtPwadmin?.allowCalibrationInspection == 'T') {
            this.buildCalStatusChoices();
        } else {
            this.domain.calStatusChoices = [];
        }
        if (this.domain.gtData.gtPwadmin?.allowPreventMaint == 'T') {
            this.buildPmStatusChoices();
            this.buildPmTypeChoices();
        } else {
            this.domain.pmStatusChoices = [];
            this.domain.pmTypeChoices = [];
        }
        // setTimeout(() => {
            this.changeProcessChoice();
        // }, 0);
    }

    getStockRoomLocation (): Subscription {
        this.gtStockRoomListWithDups = [];
        let gtStockRoomList: AcGtAccess[] = [];
        let request: BaseRequestDTO = {
            "businessUnit": this.userData.businessUnit
        };
        return this.gtProcessListService.getToolTypeToStockRoom(request).subscribe(data => {
            if (data.message) {
                this.tipSharedService.uiRouter.stateService.go('error', { "data": data.message });
            } else {
                this.gtStockRoomListWithDups = data.gtAccess; // list of AcGtAccess records
                this.stockRoomMap = {};
                for (let i = 0; i < this.gtStockRoomListWithDups.length; i++) {
                    let key: string = this.gtStockRoomListWithDups[i].gtype + this.gtStockRoomListWithDups[i].stockRoom;
                    if (!this.stockRoomMap[key]) {
                        this.stockRoomMap[key] = [];
                        gtStockRoomList.push(this.gtStockRoomListWithDups[i]);
                        this.stockRoomMap[key].push(this.gtStockRoomListWithDups[i].acGtsn);
                    } else {
                        this.stockRoomMap[key].push(this.gtStockRoomListWithDups[i].acGtsn);
                    }
                }
                for (let i = 0; i < gtStockRoomList.length; i++) {
                    let groupKey = gtStockRoomList[i].gtype + gtStockRoomList[i].stockRoom;
                    gtStockRoomList[i].gtsnGroup = this.stockRoomMap[groupKey];
                }
                this.gtStockRoomList = gtStockRoomList;
                for (let item of this.gtStockRoomList) {
                    if (this.gtTypeList.indexOf(item.gtype) == -1) {
                        this.gtTypeList.push(item.gtype);
                    }
                    if (this.stockroomList.indexOf(item.stockRoom) == -1) {
                        this.stockroomList.push(item.stockRoom);
                    }
                }
            }
        });
    }

    buildAdditionalGridColumns(): TipGridColumn[] {
        let dataGrid: dxDataGrid = this.gtProcessDataGrid.getGridInstance();
        let columns: TipGridColumn[] = this.gtProcessListService.getGtProcessListColumns( this.vari[0] );
        let additionalColumns: TipGridColumn[] = GridHelper.getAdditionalGridColumns(this.vari, dataGrid, this.domain.gtProcessListGridData, columns, []);
        additionalColumns = !listNullOrEmpty(additionalColumns) ? additionalColumns : columns;
        return additionalColumns;
    }
    
    updatePivotDataSource(): void { // TODO: might not need it
        this.pivotDataSource = TipPivotGridComponent.makePivotGridDataSource(this.domain.currentGtGridResults,
            this.buildAdditionalGridColumns());
    }

    buildProcessChoices(): void {
        let lang: any = this.vari[0];
        this.domain.processChoices = [];
        for (let i = 0; i < gtProcessChoice.length; i++) {
            if (gtProcessChoice[i].key == 'C' && this.domain.gtData.gtPwadmin?.allowCalibrationInspection == 'T') {
                let entry: any = {};
                entry.id = gtProcessChoice[i].key;
                entry.name = lang[gtProcessChoice[i].display];
                this.domain.processChoices.push(entry);
                if (!this.domain.processChoice) {
                    this.domain.processChoice = 'C';
                }
            }
            if (gtProcessChoice[i].key == 'P' && this.domain.gtData.gtPwadmin?.allowPreventMaint == 'T') {
                let entry: any = {};
                entry.id = gtProcessChoice[i].key;
                entry.name = lang[gtProcessChoice[i].display];
                this.domain.processChoices.push(entry);
                if (!this.domain.processChoice) {
                    this.domain.processChoice = 'P';
                }
            }
        }
    }

    buildCalStatusChoices(): void {
        let lang = this.vari[0];
        this.domain.calStatusChoices = [];
        for (let i = 0; i < gtCalibrationChoice.length; i++) {
            let entry: any = {};
            entry.id = gtCalibrationChoice[i].key;
            entry.name = lang[gtCalibrationChoice[i].display];
            this.domain.calStatusChoices.push(entry);
        }
        if (!this.domain.calStatus) {
            this.domain.calStatus = 'W';
        }
    }

    buildPmStatusChoices(): void {
        let lang: any = this.vari[0];
        this.domain.pmStatusChoices = [];
        for (let i = 0; i < gtPmChoice.length; i++) {
            let entry: any = {};
            entry.id = gtPmChoice[i].key;
            entry.name = lang[gtPmChoice[i].display];
            this.domain.pmStatusChoices.push(entry);
        }
        if (!this.domain.pmStatus) {
            this.domain.pmStatus = 'W';
        }
    }

    buildPmTypeChoices(): void {
        let lang: any = this.vari[0];
        this.domain.pmTypeChoices = [];
        for (let i = 0; i < gtPmType.length; i++) {
            let entry: any = {};
            entry.id = gtPmType[i].key;
            entry.name = lang[gtPmType[i].display];
            this.domain.pmTypeChoices.push(entry);
        }
        if (!this.domain.pmTypes) {
            this.domain.pmTypes = [
                'New Article',
                'Weekly',
                'Monthly',
                'Quarterly',
                'Semi-Annual',
                'Annual',
                'Uses',
                'Interval'
            ];
        }
    }

    changeProcessChoice(): void {
        if (this.domain.processChoice == 'C') {
            if (lodash.isEmpty(this.domain.calStatus)) {
                this.domain.calStatus = "W";
            }
        }
        if (this.domain.processChoice == 'P') {
            if (lodash.isEmpty(this.domain.pmStatus)) {
                this.domain.pmStatus = 'W';
            }
            if (lodash.isEmpty(this.domain.pmTypes)) {
                this.domain.pmTypes = [
                    'New Article',
                    'Weekly',
                    'Monthly',
                    'Quarterly',
                    'Semi-Annual',
                    'Annual',
                    'Uses',
                    'Interval'
                ];
            }
        }
    }

    getGridConfig(): TipGridConfig<GtProcessItemDTO> {
        $log.info("getGridConfig");
        let gridConfig = this.gtProcessDataGrid.getDefaultGridConfigWithPagination<GtProcessItemDTO>(this.prepareGetGridConfigParams());
        
        gridConfig.columns = this.gtProcessListService.getGtProcessListColumns(this.vari[0]);
        
        const superOnIninitialized = gridConfig.onInitialized;
		gridConfig.onInitialized = (e) => {
			superOnIninitialized(e);
		}

        const superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info('GT Process List: onContentReady called');
            $log.info('GT Process List: domain.gridStateInfo before superOnContentReady:', this.domain.gridStateInfo);
            superOnContentReady(e);
            $log.info('GT Process List: domain.gridStateInfo after superOnContentReady:', this.domain.gridStateInfo);
        };

        const superOnSelectionChanged = gridConfig.onSelectionChanged;
        gridConfig.onSelectionChanged = ( e ) => {
            superOnSelectionChanged(e);
           
        };
      

        gridConfig.toolbar = this.gtProcessGridHelper.getToolBarConfig(gridConfig.columns);
        gridConfig.toolbar.items.push(GridHelper.getRefreshConfig(this.vari[0], this.refreshData.bind(this)));
        return gridConfig;
    }

   
    performGtProcessListQuery(paginationParams?: any, isPivotGridQuery = false): Promise<any> {
        // Use the pagination parameters or existing query parameters from the domain
        let params = paginationParams || this.domain.lastQuery || {};
        
        // Add required businessUnit parameter
        params.businessUnit = this.userData.businessUnit;
        
        // Set up the same parameters as the original loadGTProcessGrid method
        if(!this.domain.processChoices|| this.domain.processChoices.length == 0) {
            params.radioChoice = null;
        } else {
            params.radioChoice = this.domain.processChoice;
        } 
        if (this.domain.processChoice == 'C') {
            params.status = this.domain.calStatus;
        }
        if (this.domain.processChoice == 'P') {
            params.status = this.domain.pmStatus;
            params.strList = this.domain.pmTypes;
        }
        
        params.scheduledAssetsOnly = lodash.get(this.addCol.scheduledAssetsOnly, 'val', true);
        if(this.domain.isRecordRefreshing) {
            params.scheduledAssetsOnly = this.domain.previousQueryScheduleAssetOnly;
        }
        this.domain.previousQueryScheduleAssetOnly = params.scheduledAssetsOnly;
        
        // Step 1: Change to firstValueFrom pattern
        return firstValueFrom(this.gtProcessListService.queryGtProcessList(params)).then(data => {
            $log.info("queryGtProcess", data);
            
            // Step 3: Fix error message handling following GT pattern
            if (data.message && !this.isMessageTypeInfo(data.message, data.messageType)) {
                this.warningMessage = this.getVariMessage(data.message);
                showModal('#warningMessGtList');
                return Promise.resolve({ data: [], totalCount: 0 });
            } else {
                // Use data.records (actual server response property)
                const gtProcessList = data.records ?? [];
                this.domain.isPivotGridUpdated = isPivotGridQuery;
                
                if (!isPivotGridQuery && !params.exportingData) {
                    // Process date formatting
                    for (let item of gtProcessList) {
                        item.pmDueDate = frmtDateToDate(item.pmDueDate);
                        item.nextPmDate = frmtDateToDate(item.nextPmDate);
                    }
                    
                    // Simplified domain updates for CustomStore compatibility
                    this.domain.setCurrentGtGridResults(gtProcessList);
                    this.domain.gtProcessListGridData = gtProcessList;
                    this.domain.currentProcessChoice = this.domain.processChoice;
                } else {
                    // For pivot grid or export queries, only format dates
                    for (let item of gtProcessList) {
                        item.pmDueDate = frmtDateToDate(item.pmDueDate);
                        item.nextPmDate = frmtDateToDate(item.nextPmDate);
                    }
                }
                
                // RECONCILIATION: Trigger selection reconciliation after data loads but before grid content ready
                if (!isPivotGridQuery && !params.exportingData) {
                    console.log('RECONCILIATION: Data loaded, checking if reconciliation needed - isPivot:', isPivotGridQuery, 'isExport:', params.exportingData);
                    setTimeout(() => {
                        console.log('RECONCILIATION: Attempting to call reconcileSelectionsAfterQuery');
                        this.reconcileSelectionsAfterQuery(gtProcessList).catch(error => {
                            console.error('RECONCILIATION: Failed to reconcile selections:', error);
                        });
                    }, 100); // Small delay to ensure data is fully processed
                } else {
                    console.log('RECONCILIATION: Skipping reconciliation - isPivot:', isPivotGridQuery, 'isExport:', params.exportingData);
                }
                
                // Simplified return structure
                $log.info('performGtProcessListQuery returning:', gtProcessList.length, 'rows, first row:', gtProcessList[0]);
                $log.info('First row toolNum (rowKey):', gtProcessList[0]?.toolNum);
                return Promise.resolve({
                    data: gtProcessList,
                    totalCount: data.totalCount || gtProcessList.length
                });
            }
        }).catch(error => {
            // Simple error handling
            $log.error("GT Process query error:", error);
            return Promise.resolve({ data: [], totalCount: 0 });
        });
    }

    prepareGetGridConfigParams(): TipGridConfigPreparationParams {
        return {
            "isListGrid": true,
            "dataSource": this.gtProcessListGridCustomStore,
            "gridContainer": this.gtProcessGridContainer,
            "gridHelper": this.gtProcessGridHelper,
            "performTaskAfterQueryFunc": () => {
                $log.info('performTaskAfterQueryFunc: Called after query completion');
                return this.buildAdditionalGridColumns();
            },
            "onHeaderSelectionChangedFunc": (data, navigateToRecord) => {
                $log.info('onHeaderSelectionChangedFunc: Called with data:', data, 'navigateToRecord:', navigateToRecord);
                this.listGridSelect(data, navigateToRecord);
            },
            "isMultiSelect": true
        } as TipGridConfigPreparationParams;
    }

    getQueryParams(): QueryBuilderQueryType {
        // Return current query parameters or default ones
        if (this.domain.qfQuery) {
            return this.domain.qfQuery;
        }
        
        // Default query parameters
        let params: QueryBuilderQueryType = {};
        if (this.domain.processChoices && this.domain.processChoices.length > 0) {
            params.radioChoice = this.domain.processChoice;
        }
        if (this.domain.processChoice == 'C') {
            params.status = this.domain.calStatus;
        }
        if (this.domain.processChoice == 'P') {
            params.status = this.domain.pmStatus;
        }
        return params;
    }


    setupCustomStoreForQuery(params: QueryBuilderQueryType): void {
        this.gtProcessListGridCustomStore = this.gtProcessDataGrid.setupCustomStoreForQuery(
            "toolNum", 
            params, 
            (params) => this.performGtProcessListQuery(params)
        );
    }

    clearGtQuery(): void {
        this.domain.qfQuery = null;
    }

    queryData($event: QueryParamsType): void {
        // Initialize grid state for new query  (set listQueryInitiated BEFORE initGridStateInfo)
        $log.info('queryData: START - Setting listQueryInitiated to true');
        this.domain.gridStateInfo.listQueryInitiated = true;
        this.domain.initGridStateInfo();
        $log.info('queryData: After initGridStateInfo - listQueryInitiated:', this.domain.gridStateInfo.listQueryInitiated);
        $log.info('queryData: Grid state info:', this.domain.gridStateInfo);
        this.loadGTProcessGrid($event.params, $event.querySource);
    }

    loadGTProcessGrid(params: QueryBuilderQueryType, qsource: QuerySourceType): void {
        if (qsource == 'QF') {
            this.domain.qfQuery = lodash.cloneDeep(params);
        }
        
        // Add required businessUnit parameter
        params.businessUnit = this.userData.businessUnit;
        
        if(!this.domain.processChoices|| this.domain.processChoices.length == 0) {
            params.radioChoice = null;
        } else {
            params.radioChoice = this.domain.processChoice;
        } 
        if (this.domain.processChoice == 'C') {
            params.status = this.domain.calStatus;
        }
        if (this.domain.processChoice == 'P') {
            params.status = this.domain.pmStatus;
            params.strList = this.domain.pmTypes;
        }
        this.domain.lastQuery = params;
        if (qsource == 'QB' && this.domain.gtData) {
            params.stockRoom = this.domain.gtData.stockroom;
            params.toolType = this.domain.gtData.gtype;
        }
        
        params.scheduledAssetsOnly = lodash.get(this.addCol.scheduledAssetsOnly, 'val', true);
        if(this.domain.isRecordRefreshing) {
            params.scheduledAssetsOnly = this.domain.previousQueryScheduleAssetOnly;
        }
        this.domain.previousQueryScheduleAssetOnly = params.scheduledAssetsOnly;
        
        // Extract grid filters and sorting 
        if (this.gtProcessDataGrid && this.gtProcessDataGrid.getGridInstance() && !listNullOrEmpty(this.gtProcessDataGrid.getGridInstance().getCombinedFilter())) {
            let loadOption = {filter: this.gtProcessDataGrid.getGridInstance().getCombinedFilter()};
            params.loadOptions = this.gtProcessDataGrid.extractValidLoadOptionsAsPlainObject(loadOption);
        }
        
        // Set up CustomStore for pagination 
        if (params) {
            this.setupCustomStoreForQuery(params);
        }
        
        // Note: Data loading is now handled by CustomStore through performGtProcessListQuery
       
    }

    

    // defers data loading until identification tab
    listGridSelect(rowData: any, navigateToPage: boolean): void {
        $log.info('listGridSelect: START - rowData:', rowData, 'navigateToPage:', navigateToPage);
        if (!lodash.isEmpty(rowData)) {
            // Use grid state info for index tracking instead of searching local array
            this.domain.currentGtRecordIndex = this.domain.gridStateInfo.selectedHeaderRowIndex;
            $log.info('listGridSelect: GT selected row index:', this.domain.currentGtRecordIndex);
            $log.info('listGridSelect: Grid state info:', this.domain.gridStateInfo);
            
            // Store the selected row data directly from grid
            this.domain.gtSelectRow = rowData;
            this.domain.setGtSelectRow({ ...rowData });
            $log.info('listGridSelect: Set gtSelectRow to:', this.domain.gtSelectRow);
            
            // Load detailed GT process data now that we have a selected row
            this.loadGtProcessData();
            
            this.changeSelectedRow();
           // this.loadSelectedListRow({ ...rowData }, navigateToPage);

            // Navigate immediately using row data - defer detailed data loading until identification tab
            if (navigateToPage && !this.domain.isRecordRefreshing) {
                $log.info('listGridSelect: Navigating to identification tab');
                this.navigateToState('app.gtprocess.gtprocessident');
            }
            this.domain.isRecordRefreshing = false;
            $log.info('listGridSelect: COMPLETE - Row selection finished');
        } else {
            $log.warn('listGridSelect: No row data provided or empty rowData');
        }
    }

    changeSelectedRow(shouldUpdateDatagrid: boolean = false): void {
        // Add GT-specific business logic based on selected row status
        let selectedRow = this.domain.getGtSelectRow();
        $log.info('changeSelectedRow - selectedRow:', selectedRow, 'shouldUpdateDatagrid:', shouldUpdateDatagrid);
        if (selectedRow) {
            // Example: Disable certain operations based on GT status or process choice
            this.updateGtProcessRestrictions(selectedRow);
        }

        let dataGrid: dxDataGrid = this.gtProcessDataGrid.getGridInstance();
        if (dataGrid && shouldUpdateDatagrid) {
            // Support multi-selection like NC - GT inherits getAllSelectedListRows from PaginatedGridDomain
            let allSelectedListRows: any[] = this.domain.getAllSelectedListRows();
            if (allSelectedListRows && allSelectedListRows.length > 1) {
                // Multi-selection case
                dataGrid.selectRows(allSelectedListRows, false);
            } else if (selectedRow) {
                // Single selection case
                dataGrid.selectRows([selectedRow], false);
            }
            
            // Use proper pagination-aware scrolling instead of old index approach
            this.scrollToSelectedListRow(dataGrid, this.domain.gridStateInfo.selectedHeaderRowIndex);
        }

        // Update header information for selected GT record 
        this.updateGtProcessHeaderInfo(selectedRow);   
    }

    private updateGtProcessRestrictions(rowData: any): void {
        // GT-specific business logic for enabling/disabling operations based on row data
        // Example: Check if certain operations should be restricted based on status
        if (rowData && this.domain.listOfPreventStatusCode?.includes(rowData.gtStatusCode)) {
            // Handle restricted status logic
            $log.info('GT Process has restricted status:', rowData.gtStatusCode);
        }
    }

    private updateGtProcessHeaderInfo(rowData: any): void {
        // Update GT-specific header information when row is selected
        if (rowData) {
            // Update the domain's selected row with the current row data
            this.domain.setGtSelectRow(rowData);
            
            // Set the current record index for navigation
            this.domain.setCurrentGtIndex(this.domain.currentGtRecordIndex);
            
            // Update any calculated fields or derived properties
            this.updateGtProcessRestrictions(rowData);
            
            $log.info('GT Process header updated for tool:', rowData.toolNum);
        }
    }


    cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean {
        $log.info("cleanup eventType =" + eventType);
        let doLogout: boolean = true;
        switch (eventType) {
            case "stateChange":
                $log.info("goingtostate=", transitionInfo.goingToState);
                if (!transitionInfo.goingToState.includes("app.gtprocess")) {
                    this.clearStatusList();
                }
                break;
            case "unloadHandler": {
                super.cleanup("unloadHandler");
                break;
            }
        }
        return doLogout;
    }

    warningClickOk(): void {
        hideModal('#warningMessGtList');
        // TODO: placeholder function used only in html
    }

    changeGTAssetType(gtData) {
        this.domain.gtData.gtype = gtData.gtype;
        this.domain.gtData.stockroom = gtData.stockroom;
        this.domain.gtProcessListGridData = [];
        this.navigateToState("app.gtprocess.gtprocesslist", {}, true);
    }

    clearChoices() {
        this.domain.processChoices = [];
        this.domain.pmTypeChoices = [];
        this.domain.pmStatusChoices = [];
        this.domain.calStatusChoices = [];
    }

    refreshData() {
        if (this.domain.lastQuery) {
            this.loadGTProcessGrid(this.domain.lastQuery, 'QF');
        }
    }

    checkRecordLockStatusForRefreshingList(lockSn: any): Promise<any> {
        let previouslock = (lodash.cloneDeep(this.domain.lockedByOther) || this.domain.wasRecordLockbyOther) ? true : false;
        let params : RecordLockingRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "loginId":      this.userData.loginId,
            "lockSN":       lockSn,
            "moduleCode":   "GT"
        };
        return firstValueFrom(this.tipSharedService.angularDataService.recordLockStatus(params).pipe(
            map(response => response.body)
            )).then( result => {
            if (result && result) {
                if (!(result.isLocked && result.lockedBy != this.userData.loginId) && !(result.isLocked && result.lockedBy == this.userData.loginId) && previouslock) {
                    this.refreshSelectedRecord();
                } 
                return result;
            }

            return null;
        });
    }

    // Helper methods for GT-specific error message handling
    isMessageTypeInfo(message: string, messageType: string): boolean {
        return messageType === "INFO";
    }

    getVariMessage(message: string): string {
        // Return the message as-is or apply any GT-specific formatting
        return message;
    }

    // Get current module name for state tracking 
    getCurrentModule(currentState: string): string {
        // Extract module name from state (e.g., "app.gtprocess.gtprocesslist" -> "gtprocess")
        if (currentState && currentState.includes('gtprocess')) {
            return 'gtprocess';
        }
        return 'unknown';
    }

    // RECONCILIATION: Core method to reconcile selections after query data loads
    private async reconcileSelectionsAfterQuery(newQueryResults: any[]): Promise<void> {
        console.log('RECONCILIATION: Starting selection reconciliation check');
        console.log('RECONCILIATION: newQueryResults length:', newQueryResults?.length);
        console.log('RECONCILIATION: domain.gridStateInfo:', this.domain.gridStateInfo);
        
        // Only reconcile if we have existing selections
        if (!this.domain.gridStateInfo.allSelectedRows || this.domain.gridStateInfo.allSelectedRows.length === 0) {
            console.log('RECONCILIATION: No selections to reconcile, skipping - allSelectedRows:', this.domain.gridStateInfo.allSelectedRows);
            return;
        }

        // Check if we have a header record to validate
        const currentHeader = this.domain.gridStateInfo.selectedHeaderRow;
        if (!currentHeader) {
            console.log('RECONCILIATION: No header record to validate, skipping - selectedHeaderRow:', currentHeader);
            return;
        }

        console.log('RECONCILIATION: Validating header record:', currentHeader.rowKey);
        console.log('RECONCILIATION: allSelectedRows count:', this.domain.gridStateInfo.allSelectedRows.length);
        
        try {
            // Build validation request with current query parameters
            const validationRequest = {
                businessUnit: this.userData.businessUnit,
                toolNums: this.domain.gridStateInfo.allSelectedRows.map(row => row.rowKey),
                radioChoice: this.domain.processChoice,
                status: this.domain.processChoice === 'C' ? this.domain.calStatus : this.domain.pmStatus,
                strList: this.domain.processChoice === 'P' ? this.domain.pmTypes : undefined,
                scheduledAssetsOnly: this.domain.previousQueryScheduleAssetOnly,
                stockRoom: this.domain.gtData?.stockroom,
                toolType: this.domain.gtData?.gtype
            };
            
            console.log('RECONCILIATION: Validation request parameters:', validationRequest);

            // Call server validation
            const validationResponse = await this.gtProcessService.validateGtProcessSelections(validationRequest).toPromise();
            
            if (validationResponse.invalidToolNums && validationResponse.invalidToolNums.length > 0) {
                $log.info('RECONCILIATION: Found invalid selections:', validationResponse.invalidToolNums);
                await this.handleInvalidSelections(validationResponse.invalidToolNums, validationResponse.validToolNums);
            } else {
                $log.info('RECONCILIATION: All selections are valid, no reconciliation needed');
            }
            
        } catch (error) {
            $log.error('RECONCILIATION: Error during selection validation:', error);
            // Don't fail the entire process if validation fails
        }
    }

    // RECONCILIATION: Handle invalid selections based on business rules from flowchart
    private async handleInvalidSelections(invalidToolNums: string[], validToolNums: string[]): Promise<void> {
        console.log('RECONCILIATION: Processing invalid selections - Invalid:', invalidToolNums, 'Valid:', validToolNums);
        
        const currentHeader = this.domain.gridStateInfo.selectedHeaderRow;
        const isHeaderInvalid = invalidToolNums.includes(currentHeader.rowKey);
        
        // IMPORTANT: Check selection mode BEFORE filtering - use tip-nav-bar logic
        const wasMultiSelection = this.domain.gridStateInfo.allSelectedRows.length > 1;
        console.log('RECONCILIATION: Original selection mode - wasMultiSelection:', wasMultiSelection, 'originalCount:', this.domain.gridStateInfo.allSelectedRows.length);
        
        // Remove invalid selections from allSelectedRows
        this.domain.gridStateInfo.allSelectedRows = this.domain.gridStateInfo.allSelectedRows.filter(
            row => !invalidToolNums.includes(row.rowKey)
        );
        
        if (isHeaderInvalid) {
            console.log('RECONCILIATION: Header record is invalid, applying business rules');
            await this.updateHeaderAfterInvalidation(currentHeader, validToolNums, wasMultiSelection);
        }
        
        console.log('RECONCILIATION: Updated allSelectedRows count:', this.domain.gridStateInfo.allSelectedRows.length);
        
        // Update footer display to reflect new selection count
        const dataGrid = this.gtProcessDataGrid?.getGridInstance();
        if (dataGrid) {
            const newCount = this.domain.gridStateInfo.allSelectedRows.length;
            dataGrid.option('pager.infoText', this.gtProcessDataGrid.getGridFooterInfoText(newCount));
            console.log('RECONCILIATION: Updated footer to show Selected Rows:', newCount);
        }
    }

    // RECONCILIATION: Update header record based on business rules when current header becomes invalid
    private async updateHeaderAfterInvalidation(invalidHeader: any, validToolNums: string[], wasMultiSelection: boolean): Promise<void> {
        const remainingSelections = this.domain.gridStateInfo.allSelectedRows;
        
        console.log('RECONCILIATION: updateHeaderAfterInvalidation - wasMultiSelection:', wasMultiSelection, 'remainingCount:', remainingSelections.length);
        
        if (remainingSelections.length === 0) {
            // No valid selections remain - handle based on original selection mode
            if (wasMultiSelection) {
                console.log('RECONCILIATION: Was multi-selection mode - clearing header, no valid selections remain');
                this.clearHeaderRecord();
            } else {
                console.log('RECONCILIATION: Was single selection mode - finding previous record');
                await this.findAndSetPreviousRecord(invalidHeader);
            }
            return;
        }

        // We have valid selections - apply business rules based on original selection mode
        if (wasMultiSelection) {
            console.log('RECONCILIATION: Was multi-selection mode - applying multi-selection header update rules');
            await this.handleMultiSelectionHeaderUpdate(invalidHeader, remainingSelections);
        } else {
            // Single selection shouldn't have multiple remaining, but handle gracefully
            console.log('RECONCILIATION: Was single selection mode with remaining selections - setting to first valid');
            this.setHeaderRecord(remainingSelections[0]);
        }
    }

    // RECONCILIATION: Handle header update for multi-selection mode based on flowchart business rules
    private async handleMultiSelectionHeaderUpdate(invalidHeader: any, remainingSelections: any[]): Promise<void> {
        const invalidHeaderPageIndex = invalidHeader.pageIndex;
        
        // Priority 1: Same page alternative (last selection on same page)
        const samePageSelections = remainingSelections.filter(sel => sel.pageIndex === invalidHeaderPageIndex);
        
        if (samePageSelections.length > 0) {
            // Select LAST same-page selection per business rules (e.g., [2,5,7] -> 7 gone -> 5)
            const newHeader = samePageSelections[samePageSelections.length - 1];
            $log.info('RECONCILIATION: Using last same-page selection as new header:', newHeader.rowKey);
            this.setHeaderRecord(newHeader);
            return;
        }
        
        // Priority 2: Last valid record overall
        if (remainingSelections.length > 0) {
            const newHeader = remainingSelections[remainingSelections.length - 1];
            $log.info('RECONCILIATION: Using last overall selection as new header:', newHeader.rowKey);
            this.setHeaderRecord(newHeader);
        }
    }

    // RECONCILIATION: Find and set previous record for single selection mode
    private async findAndSetPreviousRecord(invalidHeader: any): Promise<void> {
        // For single selection, find previous record in sequence (e.g., 22 -> 21, 7 -> 6)
        // This would need to query the current page data or make a server call
        // For now, implement a simplified version that clears selection
        $log.info('RECONCILIATION: Single selection - previous record logic not yet implemented, clearing selection');
        this.clearHeaderRecord();
    }

    // RECONCILIATION: Helper methods for header management
    private isMultiSelectionMode(): boolean {
        // Check if we're in multi-selection mode based on grid configuration
        return this.domain.gridStateInfo.allSelectedRows && this.domain.gridStateInfo.allSelectedRows.length > 1;
    }

    private setHeaderRecord(rowMetaData: any): void {
        $log.info('RECONCILIATION: Setting new header record:', rowMetaData.rowKey);
        this.domain.gridStateInfo.selectedHeaderRow = rowMetaData;
        this.domain.gtSelectRow = rowMetaData.rowData;
        this.domain.currentGtRecordIndex = this.calculateGlobalIndex(rowMetaData);
    }

    private clearHeaderRecord(): void {
        $log.info('RECONCILIATION: Clearing header record');
        this.domain.gridStateInfo.selectedHeaderRow = null;
        this.domain.gtSelectRow = null;
        this.domain.currentGtRecordIndex = -1;
    }

    private calculateGlobalIndex(rowMetaData: any): number {
        // Calculate global index based on page and row index
        // This is a simplified calculation - may need refinement based on actual pagination logic
        return (rowMetaData.pageIndex * 20) + rowMetaData.rowIndex; // Assuming 20 items per page
    }
}
