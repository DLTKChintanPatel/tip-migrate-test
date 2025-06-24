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
import { CleanUpEvents, StateTransitionInfo } from '../../baseComponent.controller';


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
    isRestoringSelection: boolean = false;
    private lastSelectedCasn: number = null; // Store the last selected casn for restoration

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
        
        // Initialize grid state info with proper row key property like NC module
        this.domain.initGridStateInfo();
        this.domain.gridStateInfo.rowKeyProperty = "casn";
        
        // CRITICAL: Ensure shouldUpdateSelectionOnNextLoad is properly initialized
        // The base class resetGridStateInfo doesn't initialize this flag, causing undefined values
        this.domain.gridStateInfo.shouldUpdateSelectionOnNextLoad = false;
        $log.info('DEBUG: Initialized shouldUpdateSelectionOnNextLoad to false');
        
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
            this.changeSelectedRow(true);
        });
        this.subscribeToEventQueueService(this.domain, "RECORD_REFRESHED", () => {
            this.refreshData();
        });
        if(this.domain.isRecordRefreshing) {
            this.refreshData();
        }

        // Add UI Router transition hook to handle state changes for selection restoration
        this.deregisterTransitionOnStart = this.uiRouter.transitionService.onStart({}, (transition) => {
            const fromState = transition.from().name;
            const toState = transition.to().name;
            
            // When navigating FROM CA list TO any other CA tab, set restoration flag
            if (fromState === 'app.correctiveaction.calist' && 
                toState.includes('app.correctiveaction') && 
                toState !== fromState) {
                
                // Use domain-level restoration flag
                if (this.domain.currentCaRecordIndex >= 0 && this.domain.getSelectedListRow()) {
                    this.domain.setNeedsSelectionRestoration('transition_hook');
                }
                
                // Keep legacy logic for backward compatibility  
                if (this.domain.gridStateInfo.selectedHeaderRowIndex != null && this.lastSelectedCasn) {
                    this.domain.gridStateInfo.shouldUpdateSelectionOnNextLoad = true;
                    console.log('DEBUG: Set legacy shouldUpdateSelectionOnNextLoad = true in transition hook for casn:', this.lastSelectedCasn);
                    $log.info('DEBUG: Set legacy shouldUpdateSelectionOnNextLoad = true in transition hook for casn:', this.lastSelectedCasn);
                }
            }
        });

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

        if (!listNullOrEmpty(this.domain.getCurrentGridResults()) && this.domain.getCurrentGridResults().length > this.domain.currentCaRecordIndex) {
            //Check the lock status
            this.checkRecordLockStatus(this.domain.getCurrentGridResults()[this.domain.currentCaRecordIndex].casn);
        }
    }

    ngOnDestroy(): void {
        $log.info('DEBUG: CA List ngOnDestroy called');
        $log.info('DEBUG: selectedHeaderRowIndex:', this.domain.gridStateInfo.selectedHeaderRowIndex);
        $log.info('DEBUG: currentCaRecordIndex:', this.domain.currentCaRecordIndex);
        $log.info('DEBUG: selectedListRow.casn:', this.domain.getSelectedListRow()?.casn);
        
        // Set restoration flag if we have a valid selected row to restore
        // Check both selectedHeaderRowIndex and that we have a current selected row
        if (this.domain.gridStateInfo.selectedHeaderRowIndex != null && this.domain.getSelectedListRow()) {
			this.domain.gridStateInfo.shouldUpdateSelectionOnNextLoad = true;
            $log.info('DEBUG: Set shouldUpdateSelectionOnNextLoad = true for casn:', this.domain.getSelectedListRow().casn);
		} else {
            $log.info('DEBUG: Not setting shouldUpdateSelectionOnNextLoad - selectedHeaderRowIndex:', 
                     this.domain.gridStateInfo.selectedHeaderRowIndex, 'selectedRow:', this.domain.getSelectedListRow()?.casn);
        }
        // Deregister UI Router transition hook
        if (this.deregisterTransitionOnStart) {
            this.deregisterTransitionOnStart();
        }
        
        super.onDestroy();
    }

    cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean {
        
        switch (eventType) {
            case "stateChange":
                if (transitionInfo) {
                    // When navigating from list to any other CA tab (identification, etc.), set restoration flag
                    if (transitionInfo.leavingState.includes("app.correctiveaction.calist") && 
                        transitionInfo.goingToState.includes("app.correctiveaction") &&
                        transitionInfo.goingToState !== transitionInfo.leavingState) {
                        
                        // Use domain-level restoration flag instead of component-level flags
                        if (this.domain.currentCaRecordIndex >= 0 && this.domain.getSelectedListRow()) {
                            this.domain.setNeedsSelectionRestoration('leaving_list_tab');
                        }
                        
                        // Keep legacy flag for backward compatibility during transition
                        if (this.domain.gridStateInfo.selectedHeaderRowIndex != null && this.lastSelectedCasn) {
                            this.domain.gridStateInfo.shouldUpdateSelectionOnNextLoad = true;
                        }
                    }
                    
                    // Handle cleanup when leaving CA module entirely (like NC module does)
                    if (!transitionInfo.goingToState.includes("app.correctiveaction")) {
                        super.cleanup();
                        if (this.domain.getCaData() && this.domain.getCaData().caResults && this.domain.getCaData().caResults.casn > 0) {
                            // Unlock CA record when leaving CA module (similar to NC module)
                        }
                    }
                }
                break;
            case "tip:download":
                break;
            case "unloadHandler":
                break;
            case "tip:logout":
                super.cleanup();
                break;
            default:
                super.cleanup();
                break;
        }
        return true;
    }

    ngAfterViewInit(): void {
        this.caListGridHelper = new GridHelper(this.angularDataService, this.caListGridContainer, this.caListConfigGenericName, this.caListGrid.getGridInstance());
        
        // Follow NC module pattern for direct initialization
        this.domain.pwadminLoaded.then(() => {
            if (this.vari) {
                this.caListGridConfig = this.getListGridConfig(this.vari);
            } else {
                this.subscribeToEventQueueService(this.tipSharedService.appDomain, 'LANGUAGE_READY', () => {
                    this.vari = this.angularDataService.returnLanguage();
                    this.caListGridConfig = this.getListGridConfig(this.vari);
                });
            }
        });

        this.pivotGridHelper = new TipPivotGridHelper(this.tipSharedService.angularDataService, this.pivotGridContainer, this.pivotGridGenericName, this.pivotGridComponent.getPivotInstance());
        
        this.activate();
        
        this.conditionFormatComponent.setupConditionFormat();
        
        // Initialize timing after grid setup to prevent interference with selection state
        this.domain.startMs = new Date().getTime();
        
        // Load grid data following NC module pattern - single call in ngAfterViewInit
        this.loadListGridBasedOnPreviousActions();

        // Check for lock status on selected record like NC module
        if (!listNullOrEmpty(this.domain.getCurrentGridResults()) && this.domain.getCurrentGridResults().length > this.domain.currentCaRecordIndex) {
            this.checkRecordLockStatus(this.domain.getCurrentGridResults()[this.domain.currentCaRecordIndex].casn);
        }
    }

    activate() {
        super.activate();
    }


    refreshData() {
        if (!this.isEmptyObject(this.domain.lastQuery)) {
            this.loadCAList(this.domain.lastQuery);
            this.domain.isPivotGridUpdated = false;
        }
    }

    isEmptyObject(obj) {
        return (obj && (Object.keys(obj).length === 0));
    }

    loadListGridBasedOnPreviousActions () {
        if (this.domain.shouldPerformOpenQueryOnGridLoad()) {
            this.domain.resetGridStateAfterRecordCreationForOpenQuery(this.caListGrid);
            this.loadCAListGrid();
        } else if (this.passedQuery) {
            this.loadCAListGrid(this.passedQuery);
        } else {
            this.loadCAListGrid();
        }
    }

    loadCAListGrid(params?: any) {
        if (params) {
            this.loadCAList(params);
            this.passedQuery = null;
        } else if (this.domain.lastQuery && !this.isEmptyObject(this.domain.lastQuery)) {
            this.refreshData();
        } else if (this.domain.getCurrentGridResults() && this.domain.getCurrentGridResults().length > 0) {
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
            // If no lastQuery and no cached results, show empty grid
            this.caListGridData = [];
            this.domain.setCurrentGridResults([]);
        }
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
        // Prevent unwanted automatic first row selection during restoration
        if (this.isRestoringSelection && this.domain.gridStateInfo.selectedHeaderRowIndex === 0 && !navigateToPage) {
            return;
        }
        
        this.domain.currentCaRecordIndex = this.domain.gridStateInfo.selectedHeaderRowIndex;
        this.domain.setSelectedListRow({ ...rowData });
        
        // Store the selected casn for restoration purposes
        this.lastSelectedCasn = rowData?.casn;
        
        // Ensure selectedHeaderRowIndex is set for future restoration
        this.domain.gridStateInfo.selectedHeaderRowIndex = this.domain.currentCaRecordIndex;
        
        this.caRowData = { ...rowData };
        
        this.changeSelectedRow();
        this.loadSelectedListRow({ ...rowData }, navigateToPage);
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
            e.component.beginUpdate();
            superOnContentReady(e);
            
            // Handle selection restoration following NC module pattern
            if(!this.isGridContentReadyExecuted) {
                this.caListGridContentReadyHandler(e);
            }
            this.isGridContentReadyExecuted = true;
            
            e.component.endUpdate();
            storeState(e.component, this.domain.setGridSetting.bind(this.domain));
        };
        const superOnSelectionChanged = gridConfig.onSelectionChanged;
        gridConfig.onSelectionChanged = (e) => {
            if(this.isGridContentReadyExecuted){
                superOnSelectionChanged(e);
                this.onSelectionChangedProcess(e);
                // Update CA type allowEdit like NC module updates readonly flag
                this.setCaTypeAllowEdit();
            }
        };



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

    caListGridContentReadyHandler(e) {
        // Additional content ready handling for CA list grid
        // Similar to NC module pattern for proper initialization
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
        if (qsource == 'QF') {
            this.domain.qfQuery = lodash.cloneDeep(params);
        }
        //this.domain.currentCaRecordIndex = 0;
        this.domain.query = params;

        this.domain.initGridStateInfo();
        // Initialize casn as the row key property for grid pagination state
        this.domain.gridStateInfo.rowKeyProperty = "casn";
        // CRITICAL: Ensure shouldUpdateSelectionOnNextLoad is properly initialized after reset
        this.domain.gridStateInfo.shouldUpdateSelectionOnNextLoad = false;
        
        $log.info(`queryCAList start: ${new Date().getTime() - this.domain.startMs}`);
        if (this.caListGrid && this.caListGrid.getGridInstance() && !listNullOrEmpty(this.caListGrid.getGridInstance().getCombinedFilter())) {
            let loadoption = {filter: this.caListGrid.getGridInstance().getCombinedFilter()};
            params.loadOptions = this.caListGrid.extractValidLoadOptionsAsPlainObject(loadoption);
        }
        if (params) {
            params.supplierSiteCodeMap = this.userData.supplierSiteCodeMap;

            this.setupCustomStoreForQuery(params);
        }
    }

    setupCustomStoreForQuery(params: QueryBuilderQueryType) {
        this.caListGridCustomStore = this.caListGrid.setupCustomStoreForQuery("casn", params, (params) => this.performCaListQuery(params));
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
                    this.domain.setCurrentGridResults(this.domain.gridStateInfo.pageData.get(currentPageIndex));
                    
                    this.domain.showDetailed = params.showLine;
                    $log.info("loadCAList.messageType: " + data.body.messageType);
                    this.caListGridData = data.body.caresponseDTO ? data.body.caresponseDTO : [];
                    this.domain.setGridResults(this.caListGridData);
                    this.domain.setCaList(this.domain.gridStateInfo.pageData.get(currentPageIndex));
                    this.updateDateGridColumnsToMapSource();
                    
                    // Handle selection restoration when returning to list tab - check domain flag first
                    const needsDomainRestoration = this.domain.needsSelectionRestoration();
                    const needsLegacyRestoration = this.domain.gridStateInfo.shouldUpdateSelectionOnNextLoad;
                    
                    if (needsDomainRestoration || needsLegacyRestoration) {
                        this.domain.gridStateInfo.shouldUpdateSelectionOnNextLoad = false;
                        // Clear listQueryInitiated to prevent grid's automatic first-row selection
                        this.domain.gridStateInfo.listQueryInitiated = false;
                        this.isRestoringSelection = true;
                        setTimeout(() => {
                            this.changeSelectedRow(true);
                            
                            setTimeout(() => {
                                this.isRestoringSelection = false;
                                // Clear domain restoration flag after selection is applied
                                this.domain.clearSelectionRestoration();
                            }, 200);
                        }, 100);
                    } else {
                        // Only clear selected row if we're not restoring selection and not currently in restoration process
                        if (!this.isRestoringSelection) {
                            this.domain.setSelectedListRow(null);
                        }
                    }
                    this.caPwadmin = data.body.caPwadmin;
                    this.domain.setCaPwadmin(this.caPwadmin);
                    this.firstLoad = true;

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


    onSelectionChangedProcess(e): void {
        // Update all selected rows in domain for multi-selection support
        this.domain.allSelectedListRows = e.selectedRowsData;
    }

    updatePivotDataSource() {
        const params: QueryBuilderQueryType = {...this.domain.lastQuery, isAllDataRequired: true, requireTotalCount: false};
		this.performCaListQuery(params, true).then((data) => {
			this.pivotDataSource = TipPivotGridComponent.makePivotGridDataSource(data.data, this.buildAdditionalGridColumns());
		})
    }

    loadSelectedListRow(selectedListRow: CAListResultDTO, navigateToPage?: boolean): void {
        if (selectedListRow) {
            this.caRowData = selectedListRow;
            this.caRowData.isCaViewOnly = true;
            let defer = this.getCA(this.caRowData, true);
            defer.then(data => {
                if (!data?.message || data.messageType === 'INFO') {
                    super.updateDomainData(data);
                    // Always update header info with fresh data
                    if (data.caResults && Object.keys(data.caResults).length > 0) {
                        this.domain.setHeaderInfo(data.caResults);
                    }
                    if (navigateToPage && !this.domain.isRecordRefreshing) {
                        this.navigateToIdentificationTab(data.caResults);
                    }
                    this.domain.isRecordRefreshing = false;
                } else {
                    // Clear header info on error
                    this.domain.setHeaderInfo({});
                }
                this.caRowData.isCaViewOnly = false;
                this.setCaTypeAllowEdit();
            }).catch(error => {
                // Handle errors and clear header info
                this.domain.setHeaderInfo({});
                this.caRowData.isCaViewOnly = false;
                this.setCaTypeAllowEdit();
            });
        } else {
            // Clear header info when no row is selected
            this.domain.setHeaderInfo({});
        }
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
        let dataGrid = this.caListGrid?.getGridInstance();
        
        if (dataGrid && shouldUpdateDatagrid) {
            const allSelectedRows = this.domain.getAllSelectedListRows();
            const selectedRow = this.domain.getSelectedListRow();
            const currentPageData = this.domain.getCurrentGridResults();
            
            // During restoration, prioritize single selection logic to avoid corrupted allSelectedRows
            if (this.isRestoringSelection && selectedRow && currentPageData && currentPageData.length > 0) {
                // Always use single selection logic during restoration
                const targetIndex = currentPageData.findIndex(row => row.casn === selectedRow.casn);
                
                if (targetIndex >= 0) {
                    // Use index-based selection for reliable restoration
                    dataGrid.selectRowsByIndexes([targetIndex]);
                } else {
                    // Fallback to object-based selection if index not found
                    dataGrid.selectRows([selectedRow], false);
                }
            } else if (!this.isRestoringSelection && allSelectedRows && allSelectedRows.length > 1) {
                // Multi-selection logic for normal operations (not during restoration)
                dataGrid.selectRows(allSelectedRows, false);
            } else if (selectedRow && currentPageData && currentPageData.length > 0) {
                // Single selection logic for normal operations
                const targetIndex = currentPageData.findIndex(row => row.casn === selectedRow.casn);
                
                if (targetIndex >= 0) {
                    dataGrid.selectRowsByIndexes([targetIndex]);
                } else {
                    dataGrid.selectRows([selectedRow], false);
                }
            }
            this.scrollToSelectedListRow(dataGrid, this.domain.currentCaRecordIndex);
        }
        
        // Update header info when selection changes - following NC module pattern
        let caData = this.domain.getCaData();
        let caRecord = caData ? caData.caResults : {};
        if (caRecord && Object.keys(caRecord).length > 0) {
            this.domain.setHeaderInfo(caRecord);
        } else {
            // Clear header info if no valid record is selected
            this.domain.setHeaderInfo({});
        }
    }

    scrollToSelectedListRow(dataGrid: dxDataGrid, rowIndex: number) {
        if (rowIndex >= 0) {
            let pgSize = dataGrid.pageSize();
            let pageIndex = Math.floor(rowIndex / pgSize);
            let currentPageIndex = dataGrid.pageIndex();
            if (pageIndex !== currentPageIndex) {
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
