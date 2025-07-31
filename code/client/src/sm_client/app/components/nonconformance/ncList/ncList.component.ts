import { AfterViewInit, ChangeDetectionStrategy, ChangeDetectorRef, Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { NonconformanceCommonController } from '../nonconformanceCommon.controller';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import NonconformanceDomain from '../nonconformance.domain';
import { NotificationService } from 'src/sm_client/app/common/notification/notification.service';
import { NcListService } from './ncList.service';
import NonconformanceService from '../nonconformance.service';
import { TipPivotGridConfig } from '../../tipBasicComponents/tip-pivot-grid/tip-pivot-grid.types';
import { NcPwadmin } from 'src/sm_client/app/common/dataservice/domain/ncPwadmin.model';
import { TipGridConfigPreparationParams, TipGridConfig } from '../../tipBasicComponents/grid/grid.types';
import { GridHelper } from '../../tipBasicComponents/grid/gridHelper.util';
import { GridComponent } from '../../tipBasicComponents/grid/grid.component';
import { TipPivotGridHelper } from '../../tipBasicComponents/tip-pivot-grid/tip-pivot-grid-helper';
import PivotGridDataSource from 'devextreme/ui/pivot_grid/data_source';
import { TipPivotGridComponent } from '../../tipBasicComponents/tip-pivot-grid/tip-pivot-grid.component';
import { QueryBuilderConfig, QueryBuilderField, QueryBuilderQueryType, QueryParamsType, QuerySourceType } from '../../tipBasicComponents/query-builder/query-builder.types';
import { NcSQMListDTO } from 'src/sm_client/app/common/dataservice/dto/ncSQMListDTO.model';
import { NcTypeExtDTO } from 'src/sm_client/app/common/dataservice/dto/ncTypeExtDTO.model';
import lodash from 'lodash';
import { QueryRequestDTO } from 'src/sm_client/app/common/dataservice/dto/queryRequestDTO.model';
import { generateRecordLockInfoMessage } from "../../../utils/recordLockUtils";
import { hideModal, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { NcMultipleNcsnRequestDTO } from 'src/sm_client/app/common/dataservice/dto/ncMultipleNcsnRequestDTO.model';
import dxDataGrid, { RowPreparedEvent, SelectionChangedEvent } from 'devextreme/ui/data_grid';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { LocationFindFormComponent, LocationFindFormEvent } from '../../common/findFormAngular/locationFindForm/locationFindForm.component';
import { LoginIdFindFormComponent, LoginIdFindFormEvent } from '../../common/findFormAngular/loginIdFindForm/loginIdFindForm.component';
import { CleanUpEvents, StateTransitionInfo } from '../../baseComponent.controller';
import { MassReassCommForNcCaComponent, MassReassCommForNcCaEvent } from '../../common/massReassCommForNcCaAngular/massReassCommForNcCa.component';
import { MassRecordLockRequestDTO } from "src/sm_client/app/common/dataservice/dto/massRecordLockRequestDTO.model";
import { listNullOrEmpty } from "src/sm_client/app/utils/listUtils";
import { CopyMultiNcFormComponent } from '../../common/copyMultiNcForm/copyMultiNcForm.component';
import { TipConditionFormatComponent } from '../../tipBasicComponents/tip-condition-format/tip-condition-format.component';
import { ConditionFormatColumn, ConditionFormatEvent } from '../../tipBasicComponents/tip-condition-format/tip-condition-format.types';
import { CONDITIONAL_FORMAT_COLUMN_MAP, CONDITIONAL_FORMAT_MODULE_NAMES } from '../../tipBasicComponents/tip-condition-format/tip-condition-format.enums';
import { ShopFloorExecutionDomain } from '../../shopFloorExecution/shopFloorExecution.domain';
import { isNullOrEmpty, isNullOrUndefined, isObjectNullOrEmpty, objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { Nonconform } from 'src/sm_client/app/common/dataservice/domain/nonconform.model';
import { NonconformanceDTO } from 'src/sm_client/app/common/dataservice/dto/nonconformanceDTO.model';
import CustomStore from 'devextreme/data/custom_store';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import { NgZone } from '@angular/core';
import { SubSink } from 'src/sm_client/app/utils/subscription-management/subsink';

@Component({
    templateUrl: './ncList.html',
    selector: 'nc-list',
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class NcListComponent extends NonconformanceCommonController implements OnInit, OnDestroy, AfterViewInit {
    // Subscription management
    private subs: SubSink = new SubSink();
    // Track timeouts for cleanup
    private timeouts: number[] = [];
    passedQuery: any;
    filter: any = null;
    sortOptions: any = null;
    ncListGridContainer: string;
    ncListGenericName: string;
    internalUserOrAdmin: boolean;
    pivotGridConfig: TipPivotGridConfig = {};
    pivotGridHelper: TipPivotGridHelper;
    pivotDataSource: PivotGridDataSource;
    @ViewChild(TipPivotGridComponent) pivotGridComponent: TipPivotGridComponent;
    ncPwAdmin: NcPwadmin;
    selectedCheckedStatus: string = null;
    clickTimer: any = null;
    lastRowCLickedId: number = null;
    pivotGridContainer: string;
    pivotGridGenericName: string;
    firstLoad: boolean;
    listViewType: string;
    queryButton: boolean;
    ncListGridConfig: TipGridConfig<NcSQMListDTO>;
    ncListGridHelper: GridHelper;
    @ViewChild(GridComponent) ncListGrid: GridComponent;
    autoLoad: boolean;
    addCol: {[key: string]: QueryBuilderField;};
    queryArg: QueryBuilderConfig;
    gridCanExport: boolean;
    ncTypeKeyList: Map<string, NcTypeExtDTO>;
    hidePhysicalAccountability: boolean;
    disablePhysicalAccountability: boolean;
    ncRowData: NcSQMListDTO;
    physAcctStatus: string;
    physAcctObj: {locationCode?: string; loginId?: string; clearLocation?: boolean; paComments?: string; clearComments?: boolean};
    isDetailView: boolean;
    approvalPassword: string;
    paramsForRecLock: MassRecordLockRequestDTO;

    locationFindForm = new LazyLoadedChildHelper<LocationFindFormComponent>();
    locationFormFrom: string;
    currentDate: Date;
    currentScope: NcListComponent;
    massProcessEnable: boolean;
    massReverseEnable: boolean;
    pwAdminLoaded: Promise<boolean>;
	ncListGridCustomStore: CustomStore;
    isGridContentReadyExecuted: boolean = false; //Prevent triggering onSelectionChanged before grid is ready.
    needRefreshForFormatting: boolean;

    @ViewChild(LocationFindFormComponent) set locationFindFormInit(element: LocationFindFormComponent) {
        this.locationFindForm.componentSetter(element);
    }

    loginIdFindForm = new LazyLoadedChildHelper<LoginIdFindFormComponent>();
    @ViewChild(LoginIdFindFormComponent) set loginIdFindFormInit(element: LoginIdFindFormComponent) {
        this.loginIdFindForm.componentSetter(element);
    }

    massReassCommForNcCa = new LazyLoadedChildHelper<MassReassCommForNcCaComponent>();
    @ViewChild(MassReassCommForNcCaComponent) set massReassCommForNcCaInit(element: MassReassCommForNcCaComponent) {
        this.massReassCommForNcCa.componentSetter(element);
    }

    copyMultiNcForm = new LazyLoadedChildHelper<CopyMultiNcFormComponent>();
    @ViewChild(CopyMultiNcFormComponent) set copyMultiNcFormInit(element: CopyMultiNcFormComponent) {
        this.copyMultiNcForm.componentSetter(element);
    }

    @ViewChild(TipConditionFormatComponent) conditionFormatComponent: TipConditionFormatComponent;

    constructor(
        public domain: NonconformanceDomain, 
        public tipSharedService: TipSharedService,
        public notificationService: NotificationService, 
        public shopfloorexecutiondomain: ShopFloorExecutionDomain,
        public nonconformanceService: NonconformanceService, 
        public ncListService: NcListService,
        private cdr: ChangeDetectorRef,
        private zone: NgZone
    ) {
		super('ncList', domain, tipSharedService, notificationService, nonconformanceService);    

        this.ncListGridContainer = 'ncListGridContainer';
        this.ncListGenericName = this.enums.GRID_CONTAINERS_GENERIC_NAMES.NONCONFORMANCE_LIST_GENERIC_NAME;
        this.internalUserOrAdmin = this.userData.restrictSupplier == null;
        this.ncPwAdmin = this.domain.pwAdmin;
        this.domain.setProcessEnabled(false);
        this.pivotGridContainer = this.enums.GRID_CONTAINERS_GENERIC_NAMES.NC_LIST_PIVOT_CONTAINER;
        this.pivotGridGenericName = this.enums.GRID_CONTAINERS_GENERIC_NAMES.NC_LIST_PIVOT_GENERIC_NAME;

        // Need to handle loading of grid differently when we're in sfeNonconformance vs nonconformance.
        //   In sfeNonconformance we want to load all NC's with the WO # on the current SFE WorkOrder.
        // Also want to force a reload of NC list when we switch back to NC from SFE
        let prevState = this.tipSharedService.stateInfoService.getPreviousState();
        if (this.domain.listGridLoadModule != this.getCurrentModule(this.tipSharedService.stateInfoService.getCurrentState()) 
            && (prevState.includes("sfenonconformance") || !prevState.includes("app.nonconformance"))) {
            this.domain.setNcList([]);
            this.domain.lastQuery = {};
            this.domain.sfeWorkOrder = {};
            this.domain.sfeOperation = {};
        }

        this.listViewType = 'summary';
        this.queryButton = false;
        

        this.autoLoad = (!listNullOrEmpty(this.domain.getNcList()) || this.passedQuery || this.isLineItemUpdate()) ? false : true;
        this.addCol = {
            "showLine": { "val": false, "display": "SHOW_LINE_DET" },
            "showTrace": {"val": false, "display": "SHOW_TRACE"},
            "limitToLevelOne": {"val": undefined, "display": "LIMIT_TO_LEVEL_ONE"}
        };
        this.queryArg = {
            "queryType":    'NC',
            "accessName":   '',
            "useDefault":   true,
            "autoLoad":     this.autoLoad,
            "addCol":       this.addCol
        };
        this.gridCanExport = false;
        this.userData = this.tipSharedService.angularDataService.getUser().getUserData();
        this.domain.setIsStateFromNcUIConfig(false);
        this.hidePhysicalAccountability = true;
        this.disablePhysicalAccountability = true;
        
    }

    ngOnInit(): void {
        // Reset component destroyed flag on init
        if (this.hasOwnProperty('componentDestroyed')) {
            this.componentDestroyed = false;
        }
        
        super.onInit();
        this.currentScope = this;
        this.pwAdminLoaded = objectIsEmpty(this.domain.getPwAdmin()) ? this.getPwAdmin() : Promise.resolve(true);
		const fromState = lodash.get(this.tipSharedService, 'stateInfoService.stateInfo.previousState');
		this.domain.previousState = fromState;

		this.domain.gridStateInfo.listQueryInitiated  = false;
		this.domain.isPivotGridUpdated = false;

        if (this.tipSharedService.uiRouter.globals.params.data) {
            this.passedQuery = this.tipSharedService.uiRouter.globals.params.data.params;
            this.domain.stateToReturn = this.passedQuery.stateToReturn ? this.passedQuery.stateToReturn : this.domain.stateToReturn;
        }

<<<<<<< HEAD
        this.subscribeToEventQueueService(this.domain, "NC_RECORD_CHANGED", () => {
            let ncTypeCode = this.domain.ncData.ncType;
            let ncTypeRevision = this.domain.ncData.ncTypeRev;
            this.changeSelectedRow(true);
            this.loadNCTypeObject(ncTypeCode, ncTypeRevision);
            this.setReadOnlyFlagForSupplierRestrictedUser();
=======
		if(!isNullOrUndefined(this.domain.getSelectedListRow()) && !fromState.includes('nclist'))
		{
			this.lastSelectedRow = this.domain.getSelectedListRow();
		}

        const ncRecordChangedSub = this.subscribeToEventQueueService(this.domain, "NC_RECORD_CHANGED", () => {
            this.zone.run(() => {
                if (this.hasOwnProperty('componentDestroyed') && this.componentDestroyed) return;
                let ncTypeCode = this.domain.ncData.ncType;
                let ncTypeRevision = this.domain.ncData.ncTypeRev;
                this.changeSelectedRow(true);
                this.loadNCTypeObject(ncTypeCode, ncTypeRevision);
                this.cdr.markForCheck();
            });
>>>>>>> 881101f6a785928aaaff8580cea4e944df015966
        });
        if (ncRecordChangedSub) {
            this.subs.add(ncRecordChangedSub);
        }

        const sfeRecordChangedSub = this.subscribeToEventQueueService(this.domain, "SFE_RECORD_CHANGED", () => {
            this.zone.run(() => {
                if (this.hasOwnProperty('componentDestroyed') && this.componentDestroyed) return;
                this.loadSfeQuery(this.domain.externalDomain.selectedWorkOrderData);
                this.domain.setSelectedListRow(null);
                this.emptyHeaderInfo();
                if (this.domain.lastQuery) {
                    this.loadNcListGrid(this.domain.lastQuery);
                }
                this.cdr.markForCheck();
            });
        });
        if (sfeRecordChangedSub) {
            this.subs.add(sfeRecordChangedSub);
        }

        const recordRefreshedSub = this.subscribeToEventQueueService(this.domain, "RECORD_REFRESHED", () => {
            this.zone.run(() => {    
                if (this.hasOwnProperty('componentDestroyed') && this.componentDestroyed) return;    
                this.refreshData();
                this.cdr.markForCheck();
            });
        });
        if (recordRefreshedSub) {
            this.subs.add(recordRefreshedSub);
        }
        if(this.domain.isRecordRefreshing) {
            this.refreshData();
        }

        this.isGridContentReadyExecuted = false;
    }

    ngOnDestroy(): void {
		if (this.domain.gridStateInfo.selectedHeaderRowIndex != null) {
			this.domain.gridStateInfo.shouldUpdateSelectionOnNextLoad = true;
		}

        try {
            // Mark component as destroyed to prevent race conditions in async callbacks
            if (this.hasOwnProperty('componentDestroyed')) {
                this.componentDestroyed = true;
            }

            // Unsubscribe from all subscriptions at once
            if (this.subs) {
                this.subs.unsubscribe();
            }

            // Clear all timeouts to prevent memory leaks
            if (this.timeouts && this.timeouts.length > 0) {
                this.timeouts.forEach(timeoutId => clearTimeout(timeoutId));
                this.timeouts = [];
            }
        } catch (error) {
            console.error("Error during ngOnDestroy cleanup in ncList component:", error);
        } finally {
            // Always call parent onDestroy
            super.onDestroy();
        }
    }

    ngAfterViewInit(): void {
        // Wrap grid initialization in zone.run to ensure change detection is triggered properly with OnPush
        this.zone.run(() => {
            this.ncListGridHelper = new GridHelper(this.tipSharedService.angularDataService, this.ncListGridContainer, this.ncListGenericName, this.ncListGrid.getGridInstance());
            this.pwAdminLoaded.then(() => {
                if (this.vari) {
                    this.ncListGridConfig = this.listGetGridConfig();
                    // Mark for check to ensure change detection picks up the update
                    this.cdr.markForCheck();
                } else {
                    const languageReadySub = this.subscribeToEventQueueService(this.tipSharedService.appDomain, 'LANGUAGE_READY', () => {
                        if (this.hasOwnProperty('componentDestroyed') && this.componentDestroyed) return;
                        this.vari = this.tipSharedService.angularDataService.returnLanguage();
                        this.ncListGridConfig = this.listGetGridConfig();
                        // Mark for check to ensure change detection picks up the update
                        this.cdr.markForCheck();
                    });
                    
                    if (languageReadySub) {
                        this.subs.add(languageReadySub);
                    }
                }
            });
        });

        if (this.domain.isShopFloorNc && this.domain.externalDomain 
            && this.getMenuAccessMatch('NCfrmNcProcess65') != 'N' 
            && !this.objectIsEmpty(this.domain.externalDomain.selectedWorkOrderData)) {
            this.loadSfeQuery(this.domain.externalDomain.selectedWorkOrderData);
        }

        this.pivotGridHelper = new TipPivotGridHelper(this.tipSharedService.angularDataService, this.pivotGridContainer, this.pivotGridGenericName, this.pivotGridComponent.getPivotInstance());
        
        this.activate();

		this.loadListGridBasedOnPreviousActions();
        
        if (!this.ncTypeKeyList) {
            this.ncTypeKeyList = new Map();
            this.getNcTypeKeyList();
        }
        this.conditionFormatComponent.setupConditionFormat();
        this.needRefreshForFormatting = false;

		if (this.domain.getListGridCurrentPageResults().length > this.domain.currentNcRecordIndex) {
			this.lockStatusCheck(this.domain.getListGridCurrentPageResults()[this.domain.currentNcRecordIndex].ncsn);
		}        
    }

	loadListGridBasedOnPreviousActions(): void {
		// Add debugging for grid loading
		console.debug('[ncList] Loading list grid based on previous actions');
		
		// Ensure change detection after grid loading
		// This helps with OnPush strategy to make sure the view gets updated
		const timeoutId1 = setTimeout(() => {
			// Check if component is destroyed before executing
			if (this.componentDestroyed) return;
			// Run data operations outside Angular zone for better performance
			this.zone.runOutsideAngular(() => {
				// Check if the current view has an active query already in progress
				// This prevents overriding user-initiated queries like "NC Number which is blank"
				const hasActiveGridQuery = this.ncListGrid && 
					this.ncListGrid.getGridInstance() && 
					this.ncListGrid.getGridInstance().getCombinedFilter();
					
				if (hasActiveGridQuery) {
					// If there's already an active query in the grid, don't override it
					console.debug('[ncList] Grid has an active query, using existing filter');
					// Only UI updates need to run in zone
					this.zone.run(() => this.batchDetectChanges());
					return;
				}
				
				if (this.domain.shouldPerformOpenQueryOnGridLoad()) {
					this.domain.resetGridStateAfterRecordCreationForOpenQuery(this.ncListGrid);
					this.loadNcListGrid();
				} else if (this.domain.lastQuery && this.isLineItemUpdate() && !this.passedQuery && !this.domain.isShopFloorNc && this.domain.showLine) {
					this.refreshData();
				} else if (this.passedQuery) {
					this.loadNcListGrid(this.passedQuery);
					this.passedQuery = null;
				} else if (!isObjectNullOrEmpty(this.domain.lastQuery)) {
					this.queryArg.autoLoad = false;
					this.loadNcListGrid(this.domain.lastQuery);
				} else if (this.queryArg.autoLoad) {
					// When no previous actions are found, simulate clicking the find button
					console.debug('[ncList] No previous actions found, simulating find button click');
					// First set up default query params
					const defaultQuery = { queryType: "NC", conditions: '{}' };
					// Then trigger query to simulate find button click
					this.queryNc({ params: defaultQuery, querySource: 'QF' });
				} else {
					// In all other cases, let the user initiate the query manually
					console.debug('[ncList] No auto-load requested, waiting for user query');
				}
				
				// Only run UI updates inside Angular zone
				this.zone.run(() => {
					// Trigger change detection manually to ensure UI updates
					this.batchDetectChanges();
				});
			});
		}, 100); // Small delay to ensure component is fully initialized
        this.timeouts.push(timeoutId1);
	}

    getCurrentModule(current: string): string {
        // looking for root routing (nonconformance vs shopfloorexecution )
        //  ie. app.nonconformance.nclist to app.shopfloorexecution.sfenonconformance.sfenclist
        let s1 = current.split('.');
        return s1[1];
    }

    queryNc($event: QueryParamsType): void {
        // Add debugging for query tracking
        console.debug('[ncList] Processing user query', $event);
        
        // Run data preparation outside Angular zone for better performance
        this.zone.runOutsideAngular(() => {
            this.tipSharedService.angularDataService.nonconformSavedData.tempNcData = {};
            this.domain.gridStateInfo.listQueryInitiated = true;
            this.domain.isPivotGridUpdated = false;		
            this.domain.initGridStateInfo();
            
            // Process the query
            this.loadNcListGrid($event.params, $event.querySource);
            
            // Only run UI updates inside Angular zone
            this.zone.run(() => {
                // Explicitly trigger change detection to ensure UI updates
                this.batchDetectChanges();
            });
        });
    }

    clearNcQuery(): void {
        this.domain.qfQuery = null;
    }

    getNcTypeKeyList(): void {
        this.nonconformanceService.getNcTypeList()
            .subscribe(data => {
                this.zone.run(() => {
                    if (data.message) {
                        this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.ncTypeKeyList = new Map();
                        let typesProcessed = 0;
                        let allSelectedListRows: NcSQMListDTO[] = this.domain.getAllSelectedListRows();
                        
                        data.ncTypeList.forEach(code => {
                            typesProcessed++;
                            this.ncTypeKeyList.set(code.typeCode, code);
                            if (typesProcessed == data.ncTypeList.length && !listNullOrEmpty(allSelectedListRows)) {
                                this.setPhysAcctButtons(allSelectedListRows);
                                this.setMassProcessAndReverseButtons(allSelectedListRows);
                            }
                        });
                    }
                    this.cdr.markForCheck();
                });
            });
    }

    drillDownAssignedTo(index: number): void {
        let datagrid = this.ncListGrid.getGridInstance();
        let key = datagrid.getKeyByRowIndex(index);
        if (key) {
            datagrid.byKey(key).then(data => {
                this.showInfoDrillDown(this.vari[0].ASSIGNED_TO, {
                    drilldownType: this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO,
                    drilldownValue: data.ncWhoResp,
                    businessUnit: data.businessUnit
                });
            });
        }
    }

    drillDownAuthor(index: number): void {
        let datagrid = this.ncListGrid.getGridInstance();
        let key = datagrid.getKeyByRowIndex(index);
        if (key) {
            datagrid.byKey(key).then(data => {
                this.showInfoDrillDown(this.vari[0].AUTHOR, {
                    drilldownType: this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO,
                    drilldownValue: data.ncInspector,
                    businessUnit: data.businessUnit
                });
            });
        }
    }

    drillDownCheckedInBy(index: number): void {
        let datagrid = this.ncListGrid.getGridInstance();
        let key = datagrid.getKeyByRowIndex(index);
        if (key) {
            datagrid.byKey(key).then(data => {
                this.showInfoDrillDown(this.vari[0].CHECKED_IN_BY, {
                    drilldownType: this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO,
                    drilldownValue: data.checkedInBy,
                    businessUnit: data.businessUnit
                });
            });
        }
    }

    drillDownCheckedOutBy(index: number): void {
        let datagrid = this.ncListGrid.getGridInstance();
        let key = datagrid.getKeyByRowIndex(index);
        if (key) {
            datagrid.byKey(key).then(data => {
                this.showInfoDrillDown(this.vari[0].CHECKED_OUT_BY, {
                    drilldownType: this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO,
                    drilldownValue: data.checkedOutBy,
                    businessUnit: data.businessUnit
                });
            });
        }
    }

    drillDownReleasedBy(index: number): void {
        let datagrid = this.ncListGrid.getGridInstance();
        let key = datagrid.getKeyByRowIndex(index);
        if (key) {
            datagrid.byKey(key).then(data => {
                this.showInfoDrillDown(this.vari[0].RELEASED_BY, {
                    drilldownType: this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO,
                    drilldownValue: data.releasedBy,
                    businessUnit: data.businessUnit
                });
            });
        }
    }

	prepareGetGridConfigParams(): TipGridConfigPreparationParams {
		return {
			"isListGrid": true,
			"dataSource": this.ncListGridCustomStore,
			"gridContainer": this.ncListGridContainer,
			"gridHelper": this.ncListGridHelper,
			"performTaskAfterQueryFunc": () => this.buildAdditionalGridColumns(),
			"onHeaderSelectionChangedFunc": (data, navigateToRecord) => this.listGridSelect(data, navigateToRecord),
			"isMultiSelect": this.domain.pwAdmin.alwProcessRptPrint == 'T'
		} as TipGridConfigPreparationParams;
	}

    listGetGridConfig() {
        let gridConfig = this.ncListGrid.getDefaultGridConfigWithPagination(this.prepareGetGridConfigParams());
        gridConfig.columns = this.ncListService.getListGridColumns(this.vari[0]);

        gridConfig.export = {
			"enabled": this.domain.pwAdmin.alwProcessGridExport == 'T',
			"allowExportSelectedData": this.domain.pwAdmin.alwProcessGridExport == 'T'
		};

		const superOnIninitialized = gridConfig.onInitialized;
		gridConfig.onInitialized = (e) => {
			superOnIninitialized(e);
		}

        const superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => { 
            // Wrap grid operations in zone.runOutsideAngular for better performance
            this.zone.runOutsideAngular(() => {
                e.component.beginUpdate();
    
                superOnContentReady(e);
                    
                if(!this.isGridContentReadyExecuted) {
                    // Run handler in zone to ensure UI updates are properly detected
                    this.zone.run(() => {
                        this.ncListGridContentReadyHandler(e);
                    });
                }
                this.isGridContentReadyExecuted = true;
    
                e.component.endUpdate();
                
                // Ensure changes are detected after grid operations complete
                this.zone.run(() => this.cdr.markForCheck());
            });
        };

		const superOnSelectionChanged = gridConfig.onSelectionChanged;
		gridConfig.onSelectionChanged = (e) => {
            if(this.isGridContentReadyExecuted) {
<<<<<<< HEAD
                superOnSelectionChanged(e);
			    this.onSelectionChangedProcess(e);
                this.setReadOnlyFlagForSupplierRestrictedUser();
=======
                // Wrap in zone.runOutsideAngular for performance-critical operations
                this.zone.runOutsideAngular(() => {
                    superOnSelectionChanged(e);
                    
                    // Run UI updates inside zone to ensure proper change detection
                    this.zone.run(() => {
                        this.onSelectionChangedProcess(e);
                        this.cdr.markForCheck();
                    });
                });
>>>>>>> 881101f6a785928aaaff8580cea4e944df015966
            }
		}

        gridConfig.onRowPrepared = (e) => {
            // Row preparation can be intensive, so run outside the Angular zone
            this.zone.runOutsideAngular(() => {
                this.ncListGridRowPreparedHandler(e);
            });
        };
		
        gridConfig.toolbar = this.ncListGridHelper.getToolBarConfig(gridConfig.columns);
        gridConfig.toolbar.items.push(GridHelper.getRefreshConfig(this.vari[0], this.refreshData.bind(this)));
        gridConfig.toolbar.items.unshift(GridHelper.getConditionFormatConfig(this.vari[0], this.openConditionalFormattingModal.bind(this)));
        gridConfig.toolbar.items.push(GridHelper.activatePivotGrid(this.vari[0], this.pivotGridComponent, (() => this.openPivotGrid())));

        return gridConfig;
    }

	onSelectionChangedProcess(e: SelectionChangedEvent): void {
		this.setPhysAcctButtons(e.selectedRowsData);
		this.setMassProcessAndReverseButtons(e.selectedRowsData);
	}

	ncListGridContentReadyHandler(e) {
		// Handle grid column visibility based on user permissions
		// This is a critical zone operation for grid performance
		if (this.userData && this.userData.showPartCost !== "T") {
			// Run column visibility updates in a safe way
			try {
				e.component.columnOption("ncPnCost", "visible", false);
				e.component.columnOption("partExtendedCost", "visible", false);
				e.component.columnOption('ncPnCost', 'showInColumnChooser', false);
				e.component.columnOption('partExtendedCost', 'showInColumnChooser', false);
			} catch (error) {
				console.error('Error updating column visibility in ncListGridContentReadyHandler', error);
			}
		}
		
		// Ensure changes are detected after grid updates
		this.cdr.markForCheck();
	}

	ncListGridRowPreparedHandler(e: RowPreparedEvent) {

		if (e.rowType == 'data') {
			this.formatRows(e);
		} 
	}

    openConditionalFormattingModal() {
        this.conditionFormatComponent.openConditionFormat();
    }

    loadNcListGrid(params?: QueryBuilderQueryType, qsource?: QuerySourceType) {
        // Run data preparation outside Angular zone for better performance
        this.zone.runOutsideAngular(() => {
            if (!isNullOrEmpty(qsource) && qsource == 'QF') {
                this.domain.qfQuery = lodash.cloneDeep(params);
            }

            if (isObjectNullOrEmpty(params)) {
                params = { queryType: "NC", conditions: '{}' };
            }

            this.domain.isPivotGridUpdated = false;
            this.domain.showLine = this.queryArg.addCol["showLine"].val as boolean;
            this.domain.lineItemUpdated = false;
            this.domain.lastQuery = params;

            if (this.ncListGrid && this.ncListGrid.getGridInstance() && !listNullOrEmpty(this.ncListGrid.getGridInstance().getCombinedFilter())) {
                let loadoption = {filter: this.ncListGrid.getGridInstance().getCombinedFilter()};
                params.loadOptions = this.ncListGrid.extractValidLoadOptionsAsPlainObject(loadoption);
            }

            if (params) {
                params.supplierSiteCodeMap = this.userData.supplierSiteCodeMap;
                
                // Setup custom store for query - this is a UI operation, so we need to run it inside the Angular zone
                this.zone.run(() => {
                    this.setupCustomStoreForQuery(params);
                    // Only trigger change detection after UI updates
                    this.cdr.markForCheck();
                });
            }
        });
    }

	performNcListQuery(params: QueryBuilderQueryType, isPivotGridQuery: boolean = false) {
		return firstValueFrom(this.ncListService.queryNcList(params as QueryRequestDTO)).then(data => {
            // Create a wrapper for zone-related operations
            const processResults = () => {
                if (data.message && data.messageType != "INFO") {
                    this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if (!isPivotGridQuery) {
                    if (data.message) {
                        this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                    }
                    const currentPageIndex = this.ncListGrid.getGridInstance().pageIndex();

                    this.domain.gridStateInfo.pageData.set(currentPageIndex, data.ncList ? data.ncList : []);
                    this.ncListGrid.updateSelectedRowIndex(currentPageIndex);
                    this.domain.setCurrentGridResults(this.domain.gridStateInfo.pageData.get(currentPageIndex));
                    this.domain.pwAdmin = data.ncPwadmin;
                    this.ncPwAdmin = data.ncPwadmin;
                    this.domain.setNcList(this.domain.gridStateInfo.pageData.get(currentPageIndex));
                    this.ncRowData = null;
                    this.needRefreshForFormatting = true;
                    if(!lodash.size(this.domain.getNcList())) {
                        this.domain.setNcData({});
                    } 

                    this.domain.listGridLoadModule = this.getCurrentModule(this.tipSharedService.stateInfoService.getCurrentState());
                    
                    // Trigger change detection
                    this.cdr.markForCheck();
                }
            };
            
            // Use zone for performance-sensitive operations
            if (!isPivotGridQuery) {
                this.zone.run(processResults);
            } else {
                // For pivot grid queries, we can run outside Angular's change detection
                this.zone.runOutsideAngular(processResults);
            }
			
			return Promise.resolve({
				"data": data.ncList ?? [],
				"totalCount": data.totalCount ?? 0
			});
		}).catch(err => {
            this.zone.run(() => {
                this.tipSharedService.messageDialogBoxService.show(err, this.enums.MESSAGE_DIALOG_BOX.OK);
                this.cdr.markForCheck();
            });
			return Promise.resolve({
				"data": [],
				"totalCount": 0
			});
		});
	}

	setupCustomStoreForQuery(params: QueryBuilderQueryType) {
		this.ncListGridCustomStore = this.ncListGrid.setupCustomStoreForQuery("ncsn", params, (params) => this.performNcListQuery(params));
	}

    refreshData() {
        if (!isObjectNullOrEmpty(this.domain.lastQuery)) {
            this.loadNcListGrid(this.domain.lastQuery);
			this.domain.isPivotGridUpdated = false;
        }
    }

    listGridSelect(rowData: NcSQMListDTO, navigateToPage: boolean): void {

		this.domain.currentNcRecordIndex = this.domain.gridStateInfo.selectedHeaderRowIndex;
		this.ncRowData = { ...rowData };
		this.domain.setSelectedListRow({ ...rowData });

		this.domain.setNcType({});
		this.domain.ncTypeObject = null;
		
		this.changeSelectedRow();
		this.loadSelectedListRow({ ...rowData }, navigateToPage);
    }

    loadNCTypeObject(ncType: string, ncTypeRev: number, navigateToPage?: boolean, rowData?: NcSQMListDTO): void {
        let params = {
            "typeCode":     ncType,
            "businessUnit": this.userData.businessUnit,
            "typeRev":      ncTypeRev
        };
        this.ncListService.nonconformanceGetNcType(params)
            .subscribe( data => {
                this.zone.run(() => {
                    if ( data.message ) {
                        this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.domain.setNcType(data.ncType);
                        this.domain.ncTypeObject = data.ncType;
                        if (navigateToPage && rowData && !this.domain.isRecordRefreshing) {
                            this.navigateToIdentificationTab(rowData);
                        }
                        
                        const timeoutId2 = setTimeout(() => {
                            // Check if component is destroyed before executing
                            if (this.componentDestroyed) return;
                            this.domain.isRecordRefreshing = false;
                        }, 1000);
                        // Track timeout for cleanup
                        this.timeouts.push(timeoutId2);
                    }
                    this.cdr.markForCheck();
                });
            });
    }

    loadSelectedListRow(selectedListRow: NcSQMListDTO, navigateToPage?: boolean): void {
        if (selectedListRow) {
            let request = {
                "loginId":        this.userData.loginId,
                "businessUnit":   this.userData.businessUnit,
                "ncsn":           selectedListRow.ncsn,
                "ncnumber":       selectedListRow.ncNumber,
                "securityGroups": this.userData.securityGroups,
                "siteCode":       this.userData.restrictSupplierSite,
                "supplierNumber": this.userData.restrictSupplier,
                "isNcViewOnly":   true
            };
            this.nonconformanceService.getNcRecord(request)
                .subscribe(data => {
                    this.zone.run(() => {
                        if (!data.message || data.messageType === 'INFO') {
                            this.domain.setNcData(data);
                            this.clearSelectedLetterAndLine();
                            super.setHeaderInfo(data.ncRecord);
                            if (data.ncRecord) {
                                this.loadNCTypeObject(data.ncRecord.ncType, data.ncRecord.ncTypeRev, navigateToPage, selectedListRow);                      
                            }
                            this.lockStatusCheck(data.ncRecord.ncsn);
                        }
                        this.cdr.markForCheck();
                    });
                });
        }
    }

    lockStatusCheck(ncsn: number): void {
        this.checkRecordLockStatus(ncsn).then( data => {
            if (!this.objectIsEmpty(data)) {
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if (data.isLocked && data.lockedBy != this.userData.loginId) {
                    let warningMessage = generateRecordLockInfoMessage(this.vari, data);
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.manageSubscription("NC" + ncsn + this.userData.businessUnit, this, this.domain.topicSubscribers, this.notificationService);
                }
            }
        });
    }

    setPhysAcctButtons(e: NcSQMListDTO[]): void {
        // ncList.html uses selectedCheckedStatus == [x] to enable/disable buttons.
        //  All selected rows must match status or nothing is enabled
        this.selectedCheckedStatus = null;
        let elStatus = "";
        this.hidePhysicalAccountability = false;
        e.forEach(element => {
            // check status
            elStatus = (element.checkedStatus == null) ? "" : element.checkedStatus.toUpperCase();
            if (this.selectedCheckedStatus == null && element.physicalAccountability) {
                this.selectedCheckedStatus = elStatus;
            } else if (elStatus != this.selectedCheckedStatus || !element.physicalAccountability || element.ncStatus == "VD") {
                this.selectedCheckedStatus = "";
            }
            //check type for visibility
            let type = this.ncTypeKeyList.get(element.ncType);
            if (!type || !type.physicalAccountability || type.physicalAccountability != "T") {
                this.hidePhysicalAccountability = true;
            }
        });
    }

    createNcRecCopy() {
        this.copyMultiNcForm.loadComponent().then(element => {
            element.openCopyMultiNcForm();
        });
    }

    createNcRecCopyAllowed(): boolean {
        return this.domain.pwAdmin.allowMultipleNc == 'T' || this.domain.pwAdmin.allowCopyNc == 'T';
    }

    massCommentsReassignEnable(): boolean {
        return this.domain.pwAdmin.allowMassComments == 'T';
    }

    /**
     * TODO the commented code in checkoutDisabled, CheckInDisabled and unReleaseDisabled can be removed
     * once a security group setup is added for this purpose.
     * We do not want every user in the company to see these buttons.
     */
    checkOutDisabled(): boolean {
        return (this.selectedCheckedStatus != 'I');
    }

    checkInDisabled(): boolean {
        return (this.selectedCheckedStatus != 'O');
    }

    unReleaseDisabled(): boolean {
        return (this.selectedCheckedStatus != 'R');
    }

    checkOutSelected(): void {
        this.physAcctStatus = "O";
        this.physAcctObj = {};
        showModal('#physicalAccountabilityConfirmation');
    }

    checkInSelected(): void {
        this.physAcctStatus = "I";
        this.physAcctObj = {};
        showModal('#physicalAccountabilityConfirmation');
    }

    releaseSelected(): void {
        this.physAcctStatus = "R";
        this.physAcctObj = {};
        showModal('#physicalAccountabilityConfirmation');
    }

    unReleaseSelected(): void {
        this.physAcctStatus = "U";
        this.physAcctObj = {};
        showModal('#physicalAccountabilityConfirmation');
    }

    updateSelectedRowPhysAcctStatus() {
        let allSelectedListRows: NcSQMListDTO[] = this.domain.getAllSelectedListRows();
        allSelectedListRows.forEach(element => {
            element.checkedStatus = (this.physAcctStatus == 'U') ? 'O' : this.physAcctStatus;
        })
    }

    massUpdatePhysAcct(): void {
        let status = this.physAcctStatus;
        let rows = this.ncListGrid.getGridInstance().getSelectedRowsData();

        if (!listNullOrEmpty(rows)) {
            let params: NcMultipleNcsnRequestDTO = {
                "loginId":       this.userData.loginId,
                "businessUnit":  this.userData.businessUnit,
                "checkedStatus": status,
                "locationCode":  this.physAcctObj.locationCode,
                "comments":      this.physAcctObj.paComments,
                "ncsn":          [],
            };

            rows.forEach(element => {
                params.ncsn.push(element.ncsn);
            });

            this.ncListService.updateNcPhysicalAccountability(params)
                .subscribe(data => {
                    this.zone.run(() => {
                        if (data.message) {
                            this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                        } else if (data.data) {
                            this.updateSelectedRowPhysAcctStatus();
                            this.setPhysAcctButtons(this.domain.getAllSelectedListRows());
                        } else {
                            this.emptyHeaderInfo();
                            //clear past selected
                            this.domain.selectedListRow = null;
                            this.refreshData();
                        }
                        this.cdr.markForCheck();
                    });
                });
        }
    }

    clearPhysComments(): void {
        this.physAcctObj.paComments = "";
    }

    clearPhysLocation(): void {
        this.physAcctObj.locationCode = "";
    }

    navigateToIdentificationTab(rowData: NcSQMListDTO): void {
        this.domain.ncDispositionHidden = this.ncPwAdmin.allowViewWdPriorToWcl == 'F' && this.isLowerThanWCL(rowData);
        let params = { "ncDTO": rowData };
        this.navigateToIdentification(params);
    }

    isLowerThanWCL(rowData: NcSQMListDTO): boolean {
        return rowData && rowData.ncStatus != 'WCL' && rowData.ncStatus != 'CLS';
    }

    changeSelectedRow(shouldUpdateDatagrid: boolean = false): void {
        this.domain.ncDispositionHidden = this.ncPwAdmin.allowViewWdPriorToWcl == 'F' && this.isLowerThanWCL(this.domain.selectedListRow);
        let dataGrid = this.ncListGrid.getGridInstance();
        if (dataGrid && shouldUpdateDatagrid) {
            let allSelectedListRows: NcSQMListDTO[] = this.domain.getAllSelectedListRows();
            if (allSelectedListRows && allSelectedListRows.length > 1) {
                dataGrid.selectRows(allSelectedListRows, false);
            } else {
                dataGrid.selectRows([this.domain.getSelectedListRow()], false);
            }
            this.scrollToSelectedListRow(dataGrid, this.domain.gridStateInfo.currentPageIndex);
        }
        let ncData = this.domain.getNcData();
        let ncRec = ncData ? ncData.ncRecord : {};
        this.clearSelectedLetterAndLine();
        if (ncRec != undefined) {
            super.setHeaderInfo(ncRec);
        }
    }

    // www.devexpress.com/Support/Center/Question/Details/T501746/dxdatagrid-how-to-scroll-to-the-selected-row-on-another-page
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

    updateListView(): void {
        this.isDetailView = (this.listViewType == 'detail');
    }

    openMassCommentReass(additionalAction?: string): void {
        const timeoutId3 = setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            // Check if component is destroyed before executing
            if (this.componentDestroyed) return;
            let allSelectRows = this.ncListGrid.getGridInstance().getSelectedRowsData();
            let selectRows = this.arrayUnique(allSelectRows);
            if (!listNullOrEmpty(selectRows)) {
                let selectedRowData = [];
                this.paramsForRecLock = {
                    "recordLokingList": [],
                    "operationType":    "LOCK"
                };
                let recListForLockingRecord = [];
                for (let i = 0;i < selectRows.length;i++) {
                    let rec = {
                        "ncNumber":     selectRows[i].ncNumber,
                        "ncsn":         selectRows[i].ncsn,
                        "ncStatus":     selectRows[i].ncStatus,
                        "businessUnit": selectRows[i].businessUnit,
                        "ncWhoResp":    selectRows[i].ncWhoResp
                    };
                    let rec2 = {
                        "lockSN":       selectRows[i].ncsn,
                        "moduleCode":   "NC",
                        "businessUnit": selectRows[i].businessUnit,
                        "loginId":      this.userData.loginId
                    };
                    selectedRowData.push(rec);
                    recListForLockingRecord.push(rec2);
                }
                this.paramsForRecLock.recordLokingList = recListForLockingRecord;
                this.ncListService.massLockRecords(this.paramsForRecLock).subscribe();
                this.massReassCommForNcCa.loadComponent().then(element => {
                    element.openMassReassCommForNcCa("NC", selectedRowData, additionalAction);
                });
            }
        }, 0);
        // Track timeout for cleanup
        this.timeouts.push(timeoutId3);
    }

    arrayUnique(arr: any[]): any[] {
        return arr.filter((item, index) => arr.indexOf(item) >= index);
    }

    massReassCommOkCliked(updatedNcList: MassReassCommForNcCaEvent): void {
        this.paramsForRecLock.operationType = "UNLOCK";
        this.ncListService.massLockRecords(this.paramsForRecLock).subscribe();
        updatedNcList.forEach(ncData => {
            let ncRecord: Nonconform = ncData.ncRecord;
            let ncList: NcSQMListDTO[] = this.domain.getNcList();
            let row: NcSQMListDTO = ncList.find(item => item.ncsn == ncRecord.ncsn && item.businessUnit == ncRecord.businessUnit);
            if (row) {
                lodash.merge(row, ncRecord);
            }
        });
        if (this.domain.gridStateInfo.pageData.has(this.domain.gridStateInfo.currentPageIndex)) {
            let selectedRows: NcSQMListDTO[] = this.domain.getCurrentPageSelectedRowsData();
            if (lodash.size(selectedRows)) {
                let updatedNcData: NonconformanceDTO = updatedNcList.find(item => item.ncsn == selectedRows[0].ncsn && item.businessUnit == selectedRows[0].businessUnit);
                if (updatedNcData) {
                    this.domain.setNcData(updatedNcData);
                }
                super.setHeaderInfo(selectedRows[0]);
                this.ncListGrid.getGridInstance().selectRows(selectedRows, false);
            }
        }
    }

    cancelMassReassComm() {
        this.paramsForRecLock.operationType = "UNLOCK";
        this.ncListService.massLockRecords(this.paramsForRecLock).subscribe();
    }

    isLineItemUpdate(): boolean {
        return this.domain.lineItemUpdated;
    }

    openLocationForm(): void {
        hideModal('#physicalAccountabilityConfirmation');
        this.locationFindForm.loadComponent().then(element => {
            this.locationFormFrom = "iden";
            element.showFindForm({}, false);
        });
    }

    locationFindFormGridClickOK(selectedRow: LocationFindFormEvent): void {
        this.physAcctObj.locationCode = selectedRow[0].locateCode;
        showModal('#physicalAccountabilityConfirmation');
    }

    locationFindFormClickCancel(): void {
        showModal('#physicalAccountabilityConfirmation');
    }

    openLoginIdFindForm(): void {
        hideModal('#physicalAccountabilityConfirmation');
        this.loginIdFindForm.loadComponent().then(element => {
            element.showFindForm({}, false);
        });
    }

    loginIdFindFormGridClickOK(rows: LoginIdFindFormEvent): void {
        this.physAcctObj.loginId = rows[0].loginId;
        this.verifyLogin();
    }

    loginIdFindFormGridClickCancel(): void {
        showModal('#physicalAccountabilityConfirmation');
    }

    verifyLogin(): void {
        if (this.physAcctObj.loginId != "" && this.physAcctObj.loginId != undefined && this.physAcctObj.loginId != this.userData.loginId) {
            hideModal('#physicalAccountabilityConfirmation');
            showModal('#changeApprovalModel');
        } else {
            hideModal('#physicalAccountabilityConfirmation');
        }
    }
    
    onLoginIdChanged(value: string): void {
        if (this.physAcctObj) {
            this.physAcctObj.loginId = value;
        }
    }
    
    onPasswordChanged(value: string): void {
        this.approvalPassword = value;
    }

    changeApproval(): void {
        if ( !this.physAcctObj.loginId && !this.approvalPassword ) {
            this.tipSharedService.messageDialogBoxService.show("Please enter a valid login and Password combination before continuing.", this.enums.MESSAGE_DIALOG_BOX.OK);
        } else {
            let params = {
                "loginid":            this.physAcctObj.loginId,
                "passwd":             this.approvalPassword,
                "businessUnit":       this.userData.businessUnit,
                "responsibleForAppr": this.physAcctObj.loginId,
                "userChanged":        true,
            };
            this.ncListService.validateApprovedGrp(params)
                .subscribe(data => {
                    if ( data.message ) {
                        hideModal('#changeApprovalModel');
                        this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                        this.approvalModalClear();
                    } else {
                        if (data.isValid == true) {
                            hideModal('#changeApprovalModel');
                            showModal('#physicalAccountabilityConfirmation');
                        } else {
                            this.approvalModalClear();
                            showModal('#changeApprovalModel');
                        }
                    }
                });
        }
    }

    approvalModalClear(): void {
        this.physAcctObj.loginId = "";
        this.approvalPassword = "";
    }

    approvalModalCancel(): void {
        this.physAcctObj.loginId = "";
        showModal('#physicalAccountabilityConfirmation');
    }

    formatRows(e: RowPreparedEvent<NcSQMListDTO>) {
        let conditionalFormatMap: Map<string, ConditionFormatColumn> = CONDITIONAL_FORMAT_COLUMN_MAP.get(CONDITIONAL_FORMAT_MODULE_NAMES.NONCONFORMANCE);
        let getterMap: Map<string, Function> = new Map();
        getterMap.set(conditionalFormatMap.get("ncNextEscDate").columnValue, (data) => data.nextEscDate);
        getterMap.set(conditionalFormatMap.get("ncPriority").columnValue, (data) => data.ncPriority);
        getterMap.set(conditionalFormatMap.get("ncStatus").columnValue, (data) => data.ncStatus);
        this.conditionFormatComponent.formatGridRows(e, getterMap, CONDITIONAL_FORMAT_MODULE_NAMES.NONCONFORMANCE);
    }

	openPivotGrid() {		
		if(!this.domain.isPivotGridUpdated) {
			this.setPivotGridConfig();
			this.updatePivotDataSource();

			this.domain.isPivotGridUpdated = true;
		}
	}

    setPivotGridConfig(): void {
        this.pivotGridConfig = TipPivotGridComponent.defaultPivotGridConfig();
        this.pivotGridConfig.stateStoring = this.pivotGridHelper.initGridStateStoring();
    }

    buildAdditionalGridColumns() {
        const dataGrid = this.ncListGrid.getGridInstance();
        const columns = this.ncListService.getListGridColumns(this.vari[0]);

        let additionalColumns = GridHelper.getAdditionalGridColumns(this.vari[0], dataGrid, this.domain.getListGridCurrentPageResults(), columns, []);
        additionalColumns = !listNullOrEmpty(additionalColumns) ? additionalColumns : columns;
        return additionalColumns;
    }

    updatePivotDataSource() {
		const params: QueryBuilderQueryType = {...this.domain.lastQuery, isAllDataRequired: true, requireTotalCount: false};

		this.performNcListQuery(params, true).then((data) => {
			this.pivotDataSource = TipPivotGridComponent.makePivotGridDataSource(data.data, this.buildAdditionalGridColumns());
		});
    }

    isDisabledFromSFE() {
        return (this.domain.isShopFloorNc && (lodash.get(this, 'domain.externalDomain.sfeViewOnly', true) || !lodash.get(this, 'domain.externalDomain.userHasSkill', false)));
    }
    
    /**
     * Helper method for batched change detection with OnPush strategy
     * Safely triggers change detection with component destroyed check
     */
    batchDetectChanges(): void {
        if (this.hasOwnProperty('componentDestroyed') && this.componentDestroyed) return;
        
        // First, mark for check to tell Angular this component needs checking
        this.cdr.markForCheck();
        
        // Manual change detection instead of using service
        if (!this.componentDestroyed) {
            try {
                this.cdr.detectChanges();
            } catch (error) {
                console.error('Error during change detection in NcList:', error);
            }
        }
    }

    cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean {
        switch (eventType) {
            case "stateChange":
                if (transitionInfo) {
                    this.goingToStateWithoutSaving = transitionInfo.goingToState;
                    this.goingToStateParam = transitionInfo.goingToStateParams;
                    if (this.domain.isShopFloorNc &&
                        !this.alreadyWarnedForClockOn &&
                        (this.goingToStateWithoutSaving.includes("app.shopfloorexecution.sfenonconformance")) &&
                        this.userData.businessUnitObj.gBusinessUnitExt.sfeClockOnAutoPrompt === "T" && !this.isDisabledFromSFE()) {
                            this.doExtendChecks = true;
                            this.domain.tipSfeClockComponent.loadComponent().then(element => {
                                element.runClockOn( this.userData.loginId, this.domain.externalDomain, this.userData).then(result => {
                                    this.alreadyWarnedForClockOn = true;
                                    if (result.clockedOn) {
                                        this.getClockState();
                                    }
                                    const timeoutId4 = setTimeout(() => {
                                        // Check if component is destroyed before executing
                                        if (this.componentDestroyed) return;
                                        this.tipSharedService.uiRouter.stateService.go(this.goingToStateWithoutSaving, this.goingToStateParam);
                                    }, 100);
                                    // Track timeout for cleanup
                                    this.timeouts.push(timeoutId4);
                                });
                            });
                            break;
                    } else {
                        super.cleanup();
                        // this.saveData();
                        if ((!transitionInfo.goingToState.includes("app.nonconformance"))) {
                            if (this.domain.getNcData() && this.domain.getNcData().ncsn > 0) {
                                this.unlockNc(this.domain.getNcData().ncsn, true);
                            }
                        }
                    }
                    if ((!transitionInfo.goingToState.includes("app.nonconformance") &&
                         !transitionInfo.goingToState.includes("app.shopfloorexecution.sfenonconformance"))) {
                        this.tipSharedService.angularDataService.nonconformSavedData.tempNcData = {};
                    }
                    break;
                }
            case "tip:download":
                break;
            case "unloadHandler": {
                break;
            }
            case "tip:logout": {
                super.cleanup();
                if (this.domain.getNcData() && this.domain.getNcData().ncsn > 0) {
                    this.unlockNc(this.domain.getNcData().ncsn, true);
                }
                break;
            }
        }
        return true;
    }

    formatConditionsUpdated(e: ConditionFormatEvent) {
        if(this.needRefreshForFormatting) {
            this.ncListGrid.getGridInstance().refresh();
        }
    }
    
    setMassProcessAndReverseButtons(rows: NcSQMListDTO[]): void {
        let isNew: boolean = lodash.size(rows) && rows.every(row => row.ncStatus == "NEW");
        let isWcl: boolean =  lodash.size(rows) && rows.every(row => row.ncStatus == "WCL");
        let screenPermNew: boolean = lodash.get(this, "userData.menuAccessMap.NCtsCreatePreNew349.accessType") == 'E';
        let screenPermWcl: boolean = lodash.get(this, "userData.menuAccessMap.NCtsClosure349.accessType") == 'E';
        this.massProcessEnable = this.domain.pwAdmin.allowMassProcess == "T" && ((isNew && screenPermNew) || (isWcl && screenPermWcl)) && !this.isShopFloorNcViewOnly();
        this.massReverseEnable = this.domain.pwAdmin.allowMassReverse == "T" && isWcl && !this.isShopFloorNcViewOnly();
        rows.forEach(row => {
            if (row.ncHold == "T" || (!isNullOrEmpty(row.lockedBy) && row.lockedBy != this.userData.loginId)) {
                this.massProcessEnable = false;
                this.massReverseEnable = false;
            }
            if (row.appliesToMassProcess != "T") {
                this.massProcessEnable = false;
            }
            if (row.appliesToMassReverse != "T") {
                this.massReverseEnable = false;
            }
        });
    }
}
