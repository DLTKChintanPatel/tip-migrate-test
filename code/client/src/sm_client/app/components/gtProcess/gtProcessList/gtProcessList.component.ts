// LINT_TAG C64DAFD216DCEC47A8C2E92EB91732C6BAE4494C24E503281668A24E4ADB60B3
'use strict';

import $log from 'hlog';
import { AfterViewInit, ChangeDetectionStrategy, Component, OnDestroy, OnInit, ViewChild, signal, computed, effect } from "@angular/core";
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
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
import { TipPivotGridComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-pivot-grid/tip-pivot-grid.component';
import PivotGridDataSource from 'devextreme/ui/pivot_grid/data_source';
import { hideModal, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { frmtDateToDate } from 'src/sm_client/app/utils/dateUtils';
import { CleanUpEvents, StateTransitionInfo } from '../../baseComponent.controller';
import { GtProcessItemDTO } from 'src/sm_client/app/common/dataservice/dto/gtProcessItemDTO.model';
import { QueryBuilderConfig, QueryBuilderField, QueryBuilderQueryType, QueryParamsType, QuerySourceType } from 'src/sm_client/app/components/tipBasicComponents/query-builder/query-builder.types';
import { NotificationService } from 'src/sm_client/app/common/notification/notification.service';
import DataSource from 'devextreme/data/data_source';
import CustomStore from 'devextreme/data/custom_store';
import { TipPaginatedGridStateInfo } from '../../tipBasicComponents/grid/grid.types';
import { GtProcessRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtProcessRequestDTO.model';
import { RecordLockingRequestDTO } from 'src/sm_client/app/common/dataservice/dto/recordLockingRequestDTO.model';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import { map } from 'rxjs/operators';
import { isNullOrUndefined } from 'src/sm_client/app/utils/objectUtils';
import { QueryBuilderComponent } from 'src/sm_client/app/components/tipBasicComponents/query-builder/query-builder.component';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'gt-process-list',
    templateUrl: './gtProcessList.html',
    standalone: true,
    imports: [CommonModule, FormsModule, QueryBuilderComponent, GridComponent],
    changeDetection: ChangeDetectionStrategy.OnPush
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
    isGridContentReadyExecuted: boolean;
    isExporting?: boolean;

    // Signal properties
    warningMessage = signal<string>('');
    processChoice = signal<string>('');
    calStatus = signal<string>('');
    pmStatus = signal<string>('');
    pmTypes = signal<string[]>([]);
    processChoices = signal<any[]>([]);
    calStatusChoices = signal<any[]>([]);
    pmStatusChoices = signal<any[]>([]);
    pmTypeChoices = signal<any[]>([]);

    constructor ( public gtProcessListService: GtProcessListService, public gtProcessService: GtProcessService,
        public domain: GtProcessDomain, angularDataService: AngularDataService, navigationService: NavigationService, public tipSharedService: TipSharedService, public notificationService: NotificationService, router: Router) {
        super("gtProcessList", angularDataService, navigationService, tipSharedService, gtProcessService, domain, notificationService, router);
    }

    // Signal synchronization methods
    syncSignalsFromDomain(): void {
        this.processChoice.set(this.domain.processChoice() || '');
        this.calStatus.set(this.domain.calStatus || '');
        this.pmStatus.set(this.domain.pmStatus || '');
        this.pmTypes.set(this.domain.pmTypes || []);
        this.processChoices.set(this.domain.processChoices || []);
        this.calStatusChoices.set(this.domain.calStatusChoices || []);
        this.pmStatusChoices.set(this.domain.pmStatusChoices || []);
        this.pmTypeChoices.set(this.domain.pmTypeChoices || []);
    }

    syncSignalsToDomain(): void {
        this.domain.processChoice.set(this.processChoice());
        this.domain.calStatus = this.calStatus();
        this.domain.pmStatus = this.pmStatus();
        this.domain.pmTypes = this.pmTypes();
        this.domain.processChoices = this.processChoices();
        this.domain.calStatusChoices = this.calStatusChoices();
        this.domain.pmStatusChoices = this.pmStatusChoices();
        this.domain.pmTypeChoices = this.pmTypeChoices();
    }

    // Helper functions for signal updates
    updateProcessChoice(value: string): void {
        this.processChoice.set(value);
        this.domain.processChoice.set(value);
    }

    updateCalStatus(value: string): void {
        this.calStatus.set(value);
        this.domain.calStatus = value;
    }

    updatePmStatus(value: string): void {
        this.pmStatus.set(value);
        this.domain.pmStatus = value;
    }

    updatePmTypes(value: string[]): void {
        this.pmTypes.set(value);
        this.domain.pmTypes = value;
    }

    ngOnInit(): void {
        super.onInit();

        // Initialize signals from domain
        this.syncSignalsFromDomain();

        // Initialize pagination
        this.domain.gridStateInfo.listQueryInitiated = false;

        this.gtProcessGridContainer = GRID_CONTAINERS_GENERIC_NAMES.GT_PROCESS_LIST_GRID_CONTAINER;
        this.gtProcessGenericName = GRID_CONTAINERS_GENERIC_NAMES.GT_PROCESS_LIST_GENERIC_NAME;

        this.gtTypeList = [ '' ];
        this.stockroomList = [ '' ];

        this.addCol = {};
        this.addCol.gtTypeStockroom = {
            "display":        true,
            "gtType":         this.domain.gtData().gtype,
            "stockroom":      this.domain.gtData().stockroom,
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
            if ( this.domain.gtData() && this.domain.gtData().gtPwadmin) {
                this.initialLoad();
            } else {
                this.clearChoices();
            }
        });
    }

    initialLoad(): void {
        $log.info("initialLoad");
        this.buildProcessChoices();
        if (this.domain.gtData().gtPwadmin?.allowCalibrationInspection == 'T') {
            this.buildCalStatusChoices();
        } else {
            this.domain.calStatusChoices = [];
            this.calStatusChoices.set([]);
        }
        if (this.domain.gtData().gtPwadmin?.allowPreventMaint == 'T') {
            this.buildPmStatusChoices();
            this.buildPmTypeChoices();
        } else {
            this.domain.pmStatusChoices = [];
            this.domain.pmTypeChoices = [];
            this.pmStatusChoices.set([]);
            this.pmTypeChoices.set([]);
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
                this.navigate(['error'], { "data": data.message });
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
        let columns: TipGridColumn[] = this.gtProcessListService.getGtProcessListColumns( this.lang() );
        let additionalColumns: TipGridColumn[] = GridHelper.getAdditionalGridColumns(this.lang(), dataGrid, this.domain.gtProcessListGridData, columns, []);
        additionalColumns = !listNullOrEmpty(additionalColumns) ? additionalColumns : columns;
        return additionalColumns;
    }

    updatePivotDataSource(): void { // TODO: might not need it
        this.pivotDataSource = TipPivotGridComponent.makePivotGridDataSource(this.domain.currentGtGridResults,
            this.buildAdditionalGridColumns());
    }

    buildProcessChoices(): void {
        let lang: any = this.lang();
        this.domain.processChoices = [];
        for (let i = 0; i < gtProcessChoice.length; i++) {
            if (gtProcessChoice[i].key == 'C' && this.domain.gtData().gtPwadmin?.allowCalibrationInspection == 'T') {
                let entry: any = {};
                entry.id = gtProcessChoice[i].key;
                entry.name = lang[gtProcessChoice[i].display];
                this.domain.processChoices.push(entry);
                if (!this.domain.processChoice()) {
                    this.domain.processChoice.set('C');
                }
            }
            if (gtProcessChoice[i].key == 'P' && this.domain.gtData().gtPwadmin?.allowPreventMaint == 'T') {
                let entry: any = {};
                entry.id = gtProcessChoice[i].key;
                entry.name = lang[gtProcessChoice[i].display];
                this.domain.processChoices.push(entry);
                if (!this.domain.processChoice()) {
                    this.domain.processChoice.set('P');
                }
            }
        }
        // Sync signals after building choices
        this.processChoices.set(this.domain.processChoices);
        this.processChoice.set(this.domain.processChoice() || '');
    }

    buildCalStatusChoices(): void {
        let lang = this.lang();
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
        // Sync signals after building choices
        this.calStatusChoices.set(this.domain.calStatusChoices);
        this.calStatus.set(this.domain.calStatus);
    }

    buildPmStatusChoices(): void {
        let lang: any = this.lang();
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
        // Sync signals after building choices
        this.pmStatusChoices.set(this.domain.pmStatusChoices);
        this.pmStatus.set(this.domain.pmStatus);
    }

    buildPmTypeChoices(): void {
        let lang: any = this.lang();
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
        // Sync signals after building choices
        this.pmTypeChoices.set(this.domain.pmTypeChoices);
        this.pmTypes.set(this.domain.pmTypes);
    }

    changeProcessChoice(): void {
        if (this.domain.processChoice() == 'C') {
            if (lodash.isEmpty(this.domain.calStatus)) {
                this.domain.calStatus = "W";
            }
        }
        if (this.domain.processChoice() == 'P') {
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
        // Sync signals after changes
        this.syncSignalsFromDomain();
    }

    getGridConfig(): TipGridConfig<GtProcessItemDTO> {
        $log.info("getGridConfig");
        let gridConfig = this.gtProcessDataGrid.getDefaultGridConfigWithPagination<GtProcessItemDTO>(this.prepareGetGridConfigParams());

        gridConfig.columns = this.gtProcessListService.getGtProcessListColumns(this.lang());

        // Set dynamic keyExpr based on current query context
        gridConfig.keyExpr = this.domain.getKeyName();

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
        gridConfig.toolbar.items.push(GridHelper.getRefreshConfig(this.lang(), this.refreshData.bind(this)));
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
            params.radioChoice = this.domain.processChoice();
        }
        if (this.domain.processChoice() == 'C') {
            params.status = this.domain.calStatus;
        }
        if (this.domain.processChoice() == 'P') {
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
                this.warningMessage.set(this.getVariMessage(data.message));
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
                    this.domain.currentProcessChoice = this.domain.processChoice();
                } else {
                    // For pivot grid or export queries, only format dates
                    for (let item of gtProcessList) {
                        item.pmDueDate = frmtDateToDate(item.pmDueDate);
                        item.nextPmDate = frmtDateToDate(item.nextPmDate);
                    }
                }

                // RECONCILIATION: Only run reconciliation if user is returning from detail tabs, not on normal pagination
                if (!isPivotGridQuery && !params.exportingData) {
                    // GT Process detail tab states - all tabs except list
                    const gtProcessDetailStates = [
                        "/app/gtprocess/gtprocessident",           // Identification tab
                        "/app/gtprocess/gtprocesstoolcriteria",    // Tool Criteria tab
                        "/app/gtprocess/gtprocesscaliresults",     // Calibration Results tab
                        "/app/gtprocess/gtprocesspmresults",       // PM Results tab
                        "/app/gtprocess/gtprocesspmresult"         // PM Result tab (legacy?)
                    ];

                    // Check if user is returning from any GT Process detail tab
                    const previousState = this.tipSharedService.stateInfoService.getPreviousState();
                    const isReturningFromDetailTab = gtProcessDetailStates.some(state => previousState.includes(state));

                    if (isReturningFromDetailTab) {
                        console.log('CLIENT-SIDE RECONCILIATION: User returned from detail tab, filtering selections');
                        console.log('TIMING DEBUG: Scheduling clientSideReconciliation at:', new Date().toISOString());
                        setTimeout(() => {
                            console.log('TIMING DEBUG: About to start clientSideReconciliation at:', new Date().toISOString());
                            this.clientSideReconciliation();
                        }, 100); // Small delay to ensure data is fully processed
                    } else {
                        console.log('CLIENT-SIDE RECONCILIATION: Skipping reconciliation - normal pagination or export, previousState:', previousState);
                    }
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
            params.radioChoice = this.domain.processChoice();
        }
        if (this.domain.processChoice() == 'C') {
            params.status = this.domain.calStatus;
        }
        if (this.domain.processChoice() == 'P') {
            params.status = this.domain.pmStatus;
        }
        return params;
    }

    setupCustomStoreForQuery(params: QueryBuilderQueryType): void {
        this.gtProcessListGridCustomStore = this.gtProcessDataGrid.setupCustomStoreForQuery(
           this.domain.getKeyName(),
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
            params.radioChoice = this.domain.processChoice();
        }
        if (this.domain.processChoice() == 'C') {
            params.status = this.domain.calStatus;
        }
        if (this.domain.processChoice() == 'P') {
            params.status = this.domain.pmStatus;
            params.strList = this.domain.pmTypes;
        }
        this.domain.lastQuery = params;
        if (qsource == 'QB' && this.domain.gtData()) {
            params.stockRoom = this.domain.gtData().stockroom;
            params.toolType = this.domain.gtData().gtype;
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

        // Set up CustomStore for pagination with dynamic key support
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
            this.domain.gtSelectRow.set(rowData);
            this.domain.setGtSelectRow({ ...rowData });
            $log.info('listGridSelect: Set gtSelectRow to:', this.domain.gtSelectRow());

            // Load detailed GT process data now that we have a selected row
            this.loadGtProcessData();
            this.changeSelectedRow();
           // this.loadSelectedListRow({ ...rowData }, navigateToPage);

            // Navigate immediately using row data - defer detailed data loading until identification tab
            if (navigateToPage && !this.domain.isRecordRefreshing) {
                $log.info('listGridSelect: Navigating to identification tab');
                this.navigate(['/app/gtprocess/gtprocessident']);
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
            console.log('TIMING DEBUG: changeSelectedRow called with:', {
                timestamp: new Date().toISOString(),
                selectedListRows: allSelectedListRows?.map(row => ({ key: row.toolNum || row.gtsn, status: row.inspStatus })),
                shouldUpdateDatagrid: shouldUpdateDatagrid,
                selectedRowCount: allSelectedListRows?.length || 0
            });

            if (allSelectedListRows && allSelectedListRows.length > 1) {
                // Multi-selection case
                console.log('TIMING DEBUG: About to call dataGrid.selectRows with:', allSelectedListRows.length, 'records');
                dataGrid.selectRows(allSelectedListRows, false);
                console.log('TIMING DEBUG: dataGrid.selectRows completed - selectedRowKeys:', dataGrid.option('selectedRowKeys'));
            } else if (selectedRow) {
                // Single selection case
                console.log('TIMING DEBUG: About to call dataGrid.selectRows with single record:', { key: selectedRow.toolNum || selectedRow.gtsn, status: selectedRow.inspStatus });
                dataGrid.selectRows([selectedRow], false);
                console.log('TIMING DEBUG: dataGrid.selectRows (single) completed - selectedRowKeys:', dataGrid.option('selectedRowKeys'));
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
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
                if (!transitionInfo.goingToState.includes("/app/gtprocess")) {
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
        this.domain.gtData.update(data => ({ ...data, gtype: gtData.gtype }));
        this.domain.gtData.update(data => ({ ...data, stockroom: gtData.stockroom }));
        this.domain.gtProcessListGridData = [];

        // Update the filtered stock room list based on selected asset type
        this.updateStockRoomOptions();

        this.navigateWithReload("/app/gtprocess/gtprocesslist", {});
    }

    /**
     * Handles Asset Type selection change to filter Stock Room options dynamically
     * This is called directly when only the Asset Type dropdown changes
     */
    onAssetTypeChange(gtData: any) {
        // Update the Asset Type in the domain data if needed
        if (gtData && gtData.gtype !== undefined) {
            this.addCol.gtTypeStockroom.gtType = gtData.gtype;
        }
        this.updateStockRoomOptions();
    }

    /**
     * Updates the stock room options based on the currently selected asset type
     * to show only valid Asset Type + Stock Room combinations
     */
    updateStockRoomOptions() {
        if (this.gtStockRoomList && this.addCol && this.addCol.gtTypeStockroom) {
            const selectedAssetType = this.addCol.gtTypeStockroom.gtType;

            if (selectedAssetType && selectedAssetType !== '') {
                // Filter stock rooms that are valid for the selected asset type
                const validStockRooms = this.gtStockRoomList
                    .filter(item => item.gtype === selectedAssetType)
                    .map(item => item.stockRoom);

                // Remove duplicates and add empty option
                const uniqueStockRooms = ['', ...Array.from(new Set(validStockRooms))];

                // Update the stock room list in the query builder config
                this.addCol.gtTypeStockroom.stockroomList = uniqueStockRooms;

                // If the currently selected stock room is not valid for the new asset type, clear it
                if (this.addCol.gtTypeStockroom.stockroom &&
                    !validStockRooms.includes(this.addCol.gtTypeStockroom.stockroom)) {
                    this.addCol.gtTypeStockroom.stockroom = '';
                }
            } else {
                // If no asset type is selected, show all stock rooms
                this.addCol.gtTypeStockroom.stockroomList = this.stockroomList;
            }
        }
    }

    clearChoices() {
        this.domain.processChoices = [];
        this.domain.pmTypeChoices = [];
        this.domain.pmStatusChoices = [];
        this.domain.calStatusChoices = [];
        // Sync signals after clearing
        this.syncSignalsFromDomain();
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
        console.log('DEBUG_INITIATION_FIX: Single selection - finding previous record for invalid header:', invalidHeader);

        // Get current page data from the grid
        const currentPageData = this.domain.gridStateInfo?.pageData?.get(this.domain.gridStateInfo.currentPageIndex);
        if (!currentPageData || currentPageData.length === 0) {
            console.log('DEBUG_INITIATION_FIX: No current page data available, clearing selection');
            this.clearHeaderRecord();
            return;
        }

        console.log('DEBUG_INITIATION_FIX: Current page data length after filtering:', currentPageData.length);
        console.log('DEBUG_INITIATION_FIX: Current page data toolNums:', currentPageData.map(r => r.toolNum));

        const invalidRowIndex = invalidHeader.rowIndex;
        console.log('DEBUG_INITIATION_FIX: Invalid header was at OLD rowIndex:', invalidRowIndex);
        console.log('DEBUG_INITIATION_FIX: Invalid header rowKey (completed record):', invalidHeader.rowKey);

        // If the invalid record was NOT the first record (rowIndex > 0), select previous record
        if (invalidRowIndex > 0) {
            const previousRowIndex = invalidRowIndex - 1;
            console.log('DEBUG_INITIATION_FIX: Calculated previousRowIndex:', previousRowIndex);

            const previousRecord = currentPageData[previousRowIndex];
            console.log('DEBUG_INITIATION_FIX: Record at previousRowIndex:', previousRecord ? previousRecord.toolNum : 'undefined');

            if (previousRecord) {
                console.log('DEBUG_INITIATION_FIX: Selecting previous record at rowIndex:', previousRowIndex, 'toolNum:', previousRecord.toolNum);

                // Create new header record pointing to previous record
                // COMMENTED OUT: Hard-coded toolNum breaks started calibration which uses gtsn as key
                // Use backend-provided compositeKey instead of generateCurrentRecordKey to ensure consistent string type
                const previousRecordKey = previousRecord.compositeKey;
                const newHeaderRecord = {
                    rowKey: previousRecordKey,
                    pageIndex: this.domain.gridStateInfo.currentPageIndex,
                    rowIndex: previousRowIndex,
                    rowData: previousRecord
                };

                this.setHeaderRecord(newHeaderRecord);

                // Update allSelectedRows to contain the new record with proper structure

                this.domain.gridStateInfo.allSelectedRows = [];
                this.domain.gridStateInfo.allSelectedRows.push({
                    // COMMENTED OUT: Hard-coded toolNum breaks started calibration which uses gtsn as key
                    // rowKey: previousRecord.toolNum,
                    rowKey: previousRecordKey,
                    pageIndex: this.domain.gridStateInfo.currentPageIndex,
                    rowIndex: previousRowIndex,
                    rowData: previousRecord
                });

                // Update visual selection highlighting and footer
                this.updateGridSelectionAndFooter([previousRecord]);
                return;
            }
        }

        // If invalid record was the first record (rowIndex 0) OR previous record not found,
        // select the new first record in the current page
        const newFirstRecord = currentPageData[0];
        if (newFirstRecord) {
            console.log('RECONCILIATION: Selecting new first record at rowIndex 0, toolNum:', newFirstRecord.toolNum);

            // Use backend-provided compositeKey instead of generateCurrentRecordKey to ensure consistent string type
            const newFirstRecordKey = newFirstRecord.compositeKey;
            const newHeaderRecord = {
                rowKey: newFirstRecordKey,
                pageIndex: this.domain.gridStateInfo.currentPageIndex,
                rowIndex: 0,
                rowData: newFirstRecord
            };

            this.setHeaderRecord(newHeaderRecord);

            // Update allSelectedRows to contain the new record with proper structure
            this.domain.gridStateInfo.allSelectedRows = [];
            this.domain.gridStateInfo.allSelectedRows.push({
                // COMMENTED OUT: Hard-coded toolNum breaks started calibration which uses gtsn as key
                rowKey: newFirstRecordKey,
                pageIndex: this.domain.gridStateInfo.currentPageIndex,
                rowIndex: 0,
                rowData: newFirstRecord
            });

            // Update visual selection highlighting and footer
            this.updateGridSelectionAndFooter([newFirstRecord]);
        } else {
            console.log('RECONCILIATION: No records available on current page, clearing selection');
            this.clearHeaderRecord();
        }
    }

    // Helper method to update grid visual selection and footer count
    private updateGridSelectionAndFooter(selectedRecords: any[]): void {
        console.log('RECONCILIATION: Updating grid selection and footer for records:', selectedRecords.map(r => r.toolNum));

        const dataGrid = this.gtProcessDataGrid?.getGridInstance();
        if (!dataGrid) {
            console.log('RECONCILIATION: No dataGrid instance available');
            return;
        }

        if (selectedRecords.length > 0) {
            // COMMENTED OUT: Hard-coded toolNum breaks started calibration which uses gtsn as key
            // Use backend-provided compositeKey instead of generateCurrentRecordKey to ensure consistent string type
            const selectedKeys = selectedRecords.map(record => record.compositeKey);
            console.log('RECONCILIATION: Setting selected row keys:', selectedKeys);

            // Try multiple approaches to ensure selection is properly updated
            try {
                // Method 1: Set selectedRowKeys
                dataGrid.option('selectedRowKeys', selectedKeys);

                // Method 2: Clear and reselect to force refresh
                dataGrid.clearSelection();
                selectedKeys.forEach(key => {
                    dataGrid.selectRowsByIndexes([this.findRowIndexByKey(key, dataGrid)]);
                });

                // Method 3: Force grid refresh
                dataGrid.refresh();

                console.log('RECONCILIATION: After selection update - selectedRowKeys:', dataGrid.option('selectedRowKeys'));
            } catch (error) {
                console.error('RECONCILIATION: Error updating grid selection:', error);
            }
        } else {
            // Clear selection
            dataGrid.clearSelection();
        }

        // Update footer count - try different approaches
        try {
            const footerText = this.gtProcessDataGrid.getGridFooterInfoText(selectedRecords.length);
            console.log('RECONCILIATION: Setting footer text:', footerText);
            dataGrid.option('pager.infoText', footerText);

            // Alternative: Force footer update through pager
            const pager = dataGrid.option('pager');
            if (pager) {
                pager.infoText = footerText;
                dataGrid.option('pager', pager);
            }
        } catch (error) {
            console.error('RECONCILIATION: Error updating footer:', error);
        }
    }

    // Helper to find row index by key
    private findRowIndexByKey(key: string, dataGrid: any): number {
        const dataSource = dataGrid.getDataSource();
        if (dataSource && dataSource.items) {
            for (let i = 0; i < dataSource.items.length; i++) {
                if (dataSource.items[i].toolNum === key) {
                    return i;
                }
            }
        }
        return -1;
    }

    // CLIENT-SIDE RECONCILIATION: Simple filtering for both single and multi-selection
    private clientSideReconciliation(): void {
        console.log('DEBUG_INITIATION_FIX: clientSideReconciliation ENTRY - Started at:', new Date().toISOString());
        console.trace('DEBUG_INITIATION_FIX: clientSideReconciliation CALL STACK');
        console.log('TIMING DEBUG: clientSideReconciliation started at:', new Date().toISOString());
        console.log('TIMING DEBUG: allSelectedRows BEFORE filtering:',
            this.domain.gridStateInfo.allSelectedRows?.map(row => ({
                key: row.rowKey,
                status: row.rowData?.inspStatus,
                calStatus: row.rowData?.calStatus,
                pmStatus: row.rowData?.pmStatus
            })));
        console.log('CLIENT-SIDE RECONCILIATION: Starting simple filtering');

        const currentStatus = this.domain.processChoice() === 'C' ? this.domain.calStatus : this.domain.pmStatus;
        const processChoice = this.domain.processChoice();

        // Handle multi-selection case
        if (this.domain.gridStateInfo.allSelectedRows && this.domain.gridStateInfo.allSelectedRows.length > 1) {
            const originalCount = this.domain.gridStateInfo.allSelectedRows.length;

            // Filter out records that don't match current query status
            this.domain.gridStateInfo.allSelectedRows = this.domain.gridStateInfo.allSelectedRows.filter(row => {
                const recordStatus = this.getRecordStatus(row.rowData, processChoice);
                const isValid = recordStatus === currentStatus;
                if (!isValid) {
                    console.log('SELECTION_DEBUG: clientSideReconciliation Removing invalid multi-selection:', row.rowKey);
                }
                return isValid;
            });

            const newCount = this.domain.gridStateInfo.allSelectedRows.length;
            console.log('CLIENT-SIDE RECONCILIATION: Multi-selection filtered from', originalCount, 'to', newCount);

            // Update footer count
            const dataGrid = this.gtProcessDataGrid?.getGridInstance();
            if (dataGrid) {
                dataGrid.option('pager.infoText', this.gtProcessDataGrid.getGridFooterInfoText(newCount));
            }

            // Check if current header is still valid after filtering
            // PHASE 3.4: Enhanced with composite key support
            const currentHeader = this.domain.gridStateInfo.selectedHeaderRow;
            if (currentHeader) {
                const headerStillValid = this.domain.gridStateInfo.allSelectedRows.some(row =>
                    this.compareRowKeys(row.rowKey, currentHeader.rowKey)
                );

                if (!headerStillValid) {
                    console.log('CLIENT-SIDE RECONCILIATION: Header is invalid after filtering, updating');
                    this.handleMultiSelectionHeaderUpdate(currentHeader, this.domain.gridStateInfo.allSelectedRows);
                }
            }
        }else {
              this.domain.gridStateInfo.allSelectedRows = this.domain.gridStateInfo.allSelectedRows.filter(row => {
                const recordStatus = this.getRecordStatus(row.rowData, processChoice);
                const isValid = recordStatus === currentStatus;
                console.log('SELECTION_DEBUG: clientSideReconciliation Single-selection - rowKey:', row.rowKey, 'recordStatus:', recordStatus, 'currentStatus:', currentStatus, 'isValid:', isValid);
                if (!isValid) {
                    console.log('SELECTION_DEBUG: clientSideReconciliation Removing invalid single-selection:', row.rowKey);
                }
                return isValid;
            });
            // Handle single selection case - check if header is still valid
            // PHASE 3.4: Enhanced with composite key support
            const currentHeader = this.domain.gridStateInfo.selectedHeaderRow;
            if (currentHeader) {
                console.log('DEBUG_INITIATION_FIX: clientSideReconciliation - Checking header validity for:', currentHeader.rowKey);
                console.log('DEBUG_INITIATION_FIX: clientSideReconciliation - allSelectedRows:', this.domain.gridStateInfo.allSelectedRows.map(row => row.rowKey));

               const headerStillValid = this.domain.gridStateInfo.allSelectedRows.some(row => {
                    const matches = this.compareRowKeys(row.rowKey, currentHeader.rowKey);
                    console.log('DEBUG_INITIATION_FIX: clientSideReconciliation - Comparing row.rowKey:', row.rowKey, 'with currentHeader.rowKey:', currentHeader.rowKey, 'matches:', matches);
                    return matches;
                });

                console.log('DEBUG_INITIATION_FIX: clientSideReconciliation - headerStillValid:', headerStillValid);

                if (!headerStillValid) {
                    console.log('DEBUG_INITIATION_FIX: SECOND CALL from clientSideReconciliation - Single selection header is invalid, finding previous record');
                    this.findAndSetPreviousRecord(currentHeader);
                }
            }
        }

        console.log('TIMING DEBUG: allSelectedRows AFTER filtering:',
            this.domain.gridStateInfo.allSelectedRows?.map(row => ({
                key: row.rowKey,
                status: row.rowData?.inspStatus,
                calStatus: row.rowData?.calStatus,
                pmStatus: row.rowData?.pmStatus
            })));
        console.log('TIMING DEBUG: clientSideReconciliation completed at:', new Date().toISOString());
    }

    // Helper method to get record status
    private getRecordStatus(rowData: any, processChoice: string): string {

        if (processChoice === 'C') {
            const status = rowData.inspStatus;
            return status;
        } else {
            const pmStatus = rowData.pmStatus;
            console.log('GET RECORD STATUS DEBUG: PM pmStatus:', pmStatus);
            if (pmStatus === 'C') return 'C';
            if (pmStatus === 'S') return 'S';
            return 'W';
        }
    }

    // RECONCILIATION: Helper methods for header management
    private isMultiSelectionMode(): boolean {
        // Check if we're in multi-selection mode based on grid configuration
        return this.domain.gridStateInfo.allSelectedRows && this.domain.gridStateInfo.allSelectedRows.length > 1;
    }

    private setHeaderRecord(rowMetaData: any): void {
        $log.info('RECONCILIATION: Setting new header record:', rowMetaData.rowKey);
        this.domain.gridStateInfo.selectedHeaderRow = rowMetaData;
        this.domain.gtSelectRow.set(rowMetaData.rowData);
        this.domain.currentGtRecordIndex = this.calculateGlobalIndex(rowMetaData);
    }

    private clearHeaderRecord(): void {
        $log.info('RECONCILIATION: Clearing header record');
        this.domain.gridStateInfo.selectedHeaderRow = null;
        this.domain.gtSelectRow.set(null);
        this.domain.currentGtRecordIndex = -1;
    }

    private calculateGlobalIndex(rowMetaData: any): number {
        // Calculate global index based on page and row index
        // This is a simplified calculation - may need refinement based on actual pagination logic
        return (rowMetaData.pageIndex * 20) + rowMetaData.rowIndex; // Assuming 20 items per page
    }

}
