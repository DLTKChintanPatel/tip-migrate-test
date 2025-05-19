import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild, NgZone } from '@angular/core';
import { NonconformanceCommonController } from '../nonconformanceCommon.controller';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import NonconformanceDomain from '../nonconformance.domain';
import { NotificationService } from 'src/sm_client/app/common/notification/notification.service';
import { NcListService } from './ncList.service';
import NonconformanceService from '../nonconformance.service';
import { ChangeDetectorRef } from '@angular/core';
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
import { ValidationStateMachineService, ValidationController, ValidationState } from 'src/sm_client/app/utils/performance/validation';

@Component({
    templateUrl: './ncList.html',
    selector: 'nc-list'
})
export class NcListComponent extends NonconformanceCommonController implements OnInit, OnDestroy, AfterViewInit {
    // Button disabled state for checkout functionality
    private checkOutBtnDisabled: boolean = true;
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
    physAcctObj: {locationCode?: string; loginId?: string; clearLocation?: boolean; paComments?: string; clearComments?: boolean; firstName?: string; lastName?: string};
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
	isExporting: boolean = false;
    lastSelectedRow: any;	
	selectionUpdated: boolean = false;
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

    constructor(public domain: NonconformanceDomain, public tipSharedService: TipSharedService,
        public notificationService: NotificationService, public shopfloorexecutiondomain: ShopFloorExecutionDomain,
        public nonconformanceService: NonconformanceService, public ncListService: NcListService,
        // ChangeDetectorRef used for explicit change detection with OnPush strategy
        // No need for cleanup as it's a framework service
        private cdr: ChangeDetectorRef,
        // NgZone used to optimize change detection by batching updates
        private ngZone: NgZone,
        // Validation service for input state management
        private validationService: ValidationStateMachineService) {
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
        super.onInit();
        this.currentScope = this;
        this.pwAdminLoaded = objectIsEmpty(this.domain.getPwAdmin()) ? this.getPwAdmin() : Promise.resolve(true);
        
        // Initialize validation controller for login ID input
        this.loginValidationController = this.validationService.createValidationController<string>({
            onBlurValidation: (value) => this.doVerifyLogin(),
            onLightweightValidation: (value) => this.performLightweightValidation(value),
            debounceTime: 300,
            safetyMargin: 50
        });
		const fromState = lodash.get(this.tipSharedService, 'stateInfoService.stateInfo.previousState');
		this.domain.previousState = fromState;

		this.domain.gridStateInfo.listQueryInitiated  = false;
		this.selectionUpdated = false;
		this.domain.isPivotGridUpdated = false;

        if (this.tipSharedService.uiRouter.globals.params.data) {
            this.passedQuery = this.tipSharedService.uiRouter.globals.params.data.params;
            this.domain.stateToReturn = this.passedQuery.stateToReturn ? this.passedQuery.stateToReturn : this.domain.stateToReturn;
        }

		if(!isNullOrUndefined(this.domain.getSelectedListRow()) && !fromState.includes('nclist'))
		{
			this.lastSelectedRow = this.domain.getSelectedListRow();
		}

        this.subscribeToEventQueueService(this.domain, "NC_RECORD_CHANGED", () => {
            let ncTypeCode = this.domain.ncData.ncType;
            let ncTypeRevision = this.domain.ncData.ncTypeRev;
            this.changeSelectedRow(true);
            this.loadNCTypeObject(ncTypeCode, ncTypeRevision);
        });

        this.subscribeToEventQueueService(this.domain, "SFE_RECORD_CHANGED", () => {
            this.loadSfeQuery(this.domain.externalDomain.selectedWorkOrderData);
            this.domain.setSelectedListRow(null);
            this.emptyHeaderInfo();
            if (this.domain.lastQuery) {
                this.loadNcListGrid(this.domain.lastQuery);
            }
        });

        this.subscribeToEventQueueService(this.domain, "RECORD_REFRESHED", () => {        
            this.refreshData();
        });
        if(this.domain.isRecordRefreshing) {
            this.refreshData();
        }

        this.isGridContentReadyExecuted = false;
    }

    /**
     * Track pending change detection to batch multiple updates
     * Reduces number of change detection cycles when multiple inputs are updated
     */
    private pendingDetectChanges = false;
    private detectChangesTimeoutId: number | null = null;
    
    /**
     * Request change detection in a batched manner
     * Multiple calls within the same JavaScript event loop will be batched
     * Uses a more robust approach with double-checking isDestroyed to prevent memory leaks
     */
    private batchDetectChanges(): void {
        // If component is destroyed, don't schedule change detection
        if (this.isDestroyed) {
            return;
        }
        
        // Mark that we have a pending change detection
        this.pendingDetectChanges = true;
        
        // If we already have a scheduled update, no need to schedule another
        if (this.detectChangesTimeoutId !== null) {
            return;
        }
        
        // Capture current destroyed state for safety checking in closure
        const componentWasDestroyed = this.isDestroyed;

        // Run outside of Angular's zone to prevent triggering change detection immediately
        this.ngZone.runOutsideAngular(() => {
            // Verify component hasn't been destroyed after zone exit
            if (componentWasDestroyed || this.isDestroyed) {
                return;
            }

            // Schedule a microtask to batch multiple change detection requests
            try {
                this.detectChangesTimeoutId = window.setTimeout(() => {
                    // Double-check destroyed state before executing timeout callback
                    if (this.isDestroyed) {
                        // Clean up the timeout id
                        this.detectChangesTimeoutId = null;
                        return;
                    }

                    // Run inside Angular's zone to perform change detection
                    this.ngZone.run(() => {
                        // Final check before update
                        if (this.pendingDetectChanges && !this.isDestroyed) {
                            try {
                                this.cdr.markForCheck();
                            } catch (error) {
                                console.error('[ncList] Error during change detection:', error);
                            }
                            this.pendingDetectChanges = false;
                        }
                        this.detectChangesTimeoutId = null;
                    });
                }, 0);
            } catch (error) {
                // Handle any errors during timeout creation
                console.error('[ncList] Error scheduling change detection:', error);
                this.detectChangesTimeoutId = null;
            }
        });
    }
    
    ngOnDestroy(): void {
		if (this.domain.gridStateInfo.selectedHeaderRowIndex != null) {
			this.domain.gridStateInfo.shouldUpdateSelectionOnNextLoad = true;
		}
        
        // Set destroyed flag to prevent further operations
        this.isDestroyed = true;
        
        // Clear pending change detection timeout
        if (this.detectChangesTimeoutId !== null) {
            try {
                clearTimeout(this.detectChangesTimeoutId);
            } catch (error) {
                console.error('[ncList] Error clearing timeout:', error);
            }
            this.detectChangesTimeoutId = null;
        }
        
        // Explicitly destroy the validation controller to ensure proper cleanup
        if (this.loginValidationController) {
            try {
                this.loginValidationController.destroy();
            } catch (error) {
                console.error('[ncList] Error destroying validation controller:', error);
            }
        }

        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.ncListGridHelper = new GridHelper(this.tipSharedService.angularDataService, this.ncListGridContainer, this.ncListGenericName, this.ncListGrid.getGridInstance());
        this.pwAdminLoaded.then(() => {
			if (this.vari) {
				this.ncListGridConfig = this.listGetGridConfig();
			} else {
				this.subscribeToEventQueueService(this.tipSharedService.appDomain, 'LANGUAGE_READY', () => {
					this.vari = this.tipSharedService.angularDataService.returnLanguage();
					this.ncListGridConfig = this.listGetGridConfig();
				});
			}
		})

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
		setTimeout(() => {
			// Run inside Angular zone to ensure change detection
			this.ngZone.run(() => {
				// Check if the current view has an active query already in progress
				// This prevents overriding user-initiated queries like "NC Number which is blank"
				const hasActiveGridQuery = this.ncListGrid && 
					this.ncListGrid.getGridInstance() && 
					this.ncListGrid.getGridInstance().getCombinedFilter();
					
				if (hasActiveGridQuery) {
					// If there's already an active query in the grid, don't override it
					console.debug('[ncList] Grid has an active query, using existing filter');
					// Just ensure change detection triggers correctly
					this.batchDetectChanges();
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
					// Only use default parameters when we specifically want to auto-load
					// and there are no other queries in progress
					console.debug('[ncList] No previous actions found, loading with default parameters');
					this.loadNcListGrid({ queryType: "NC", conditions: '{}' });
				} else {
					// In all other cases, let the user initiate the query manually
					console.debug('[ncList] No auto-load requested, waiting for user query');
				}
				
				// Trigger change detection manually to ensure UI updates
				this.batchDetectChanges();
			});
		}, 100); // Small delay to ensure component is fully initialized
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
        
        this.tipSharedService.angularDataService.nonconformSavedData.tempNcData = {};
		this.domain.gridStateInfo.listQueryInitiated = true;
		this.domain.isPivotGridUpdated = false;		
		this.domain.initGridStateInfo();
        
        // Ensure we're running in Angular's zone for proper change detection
        this.ngZone.run(() => {
            this.loadNcListGrid($event.params, $event.querySource);
            
            // Explicitly trigger change detection to ensure UI updates
            this.batchDetectChanges();
        });
    }

    clearNcQuery(): void {
        this.domain.qfQuery = null;
    }

    getNcTypeKeyList(): void {
        this.nonconformanceService.getNcTypeList()
            .subscribe(data => {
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
        console.debug('[ncList] Creating grid configuration');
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
            e.component.beginUpdate();

            superOnContentReady(e);
			
            if(!this.isGridContentReadyExecuted) {
                console.debug('[ncList] First time grid content ready - calling handler');
                this.ncListGridContentReadyHandler(e);
            }
            this.isGridContentReadyExecuted = true;

            e.component.endUpdate();
            
            // Explicitly trigger change detection to ensure the UI updates
            this.batchDetectChanges();
        };

		const superOnSelectionChanged = gridConfig.onSelectionChanged;
		gridConfig.onSelectionChanged = (e) => {
            if(this.isGridContentReadyExecuted) {
                superOnSelectionChanged(e);
			    this.onSelectionChangedProcess(e);
            }
		}

        gridConfig.onRowPrepared = (e) => this.ncListGridRowPreparedHandler(e);
		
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
		console.debug('[ncList] Processing grid content ready handler');
		if (this.userData && this.userData.showPartCost !== "T") {
			e.component.columnOption("ncPnCost", "visible", false);
			e.component.columnOption("partExtendedCost", "visible", false);
			e.component.columnOption('ncPnCost', 'showInColumnChooser', false);
			e.component.columnOption('partExtendedCost', 'showInColumnChooser', false);
		} 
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
        // Add debugging to track load grid calls
        console.debug('[ncList] loadNcListGrid called with params:', params, 'qsource:', qsource);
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

			this.setupCustomStoreForQuery(params);
        }
    }

	performNcListQuery(params: QueryBuilderQueryType, isPivotGridQuery: boolean = false) {
		// Add diagnostic logging
		console.debug('[ncList] Performing NC list query', params, 'isPivotGridQuery:', isPivotGridQuery);
		
		// Use ngZone to ensure proper change detection
		return this.ngZone.runOutsideAngular(() => {
			return firstValueFrom(this.ncListService.queryNcList(params as QueryRequestDTO))
				.then(data => {
					// Log successful response
					console.debug('[ncList] Query successful', data);
					
					// Move back to Angular zone for UI updates
					return this.ngZone.run(() => {
						try {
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
								
								// Explicitly trigger change detection to update the UI
								this.batchDetectChanges();
							}
							
							return {
								"data": data.ncList ?? [],
								"totalCount": data.totalCount ?? 0
							};
						} catch (error) {
							// Log any errors during processing
							console.error('[ncList] Error processing query results:', error);
							return {
								"data": [],
								"totalCount": 0
							};
						}
					});
				})
				.catch(err => {
					// Log errors and move back to Angular zone
					console.error('[ncList] Query error:', err);
					
					return this.ngZone.run(() => {
						this.tipSharedService.messageDialogBoxService.show(err, this.enums.MESSAGE_DIALOG_BOX.OK);
						// Explicitly trigger change detection to update the UI even in error state
						this.batchDetectChanges();
						return {
							"data": [],
							"totalCount": 0
						};
					});
				});
		});
	}

	setupCustomStoreForQuery(params: QueryBuilderQueryType) {
		// Add diagnostic logging to track custom store setup
		console.debug('[ncList] Setting up custom store for query', params);
		
		// Setup the custom store with proper error handling
		this.ncListGridCustomStore = this.ncListGrid.setupCustomStoreForQuery("ncsn", params, (params) => {
			// Log when query is triggered
			console.debug('[ncList] Custom store load triggered', params);
			return this.performNcListQuery(params);
		});
		
		// Log after setup is complete
		console.debug('[ncList] Custom store setup complete');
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
                if ( data.message ) {
                    this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.setNcType(data.ncType);
                    this.domain.ncTypeObject = data.ncType;
                    if (navigateToPage && rowData && !this.domain.isRecordRefreshing) {
                        this.navigateToIdentificationTab(rowData);
                    }
                    
                    setTimeout(() => {
                        this.domain.isRecordRefreshing = false;
                    },1000);                    
                }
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
                    if (!data.message || data.messageType === 'INFO') {
                        this.domain.setNcData(data);
                        this.clearSelectedLetterAndLine();
                        super.setHeaderInfo(data.ncRecord);
                        if (data.ncRecord) {
							this.loadNCTypeObject(data.ncRecord.ncType, data.ncRecord.ncTypeRev, navigateToPage, selectedListRow);                      
						}
                        this.lockStatusCheck(data.ncRecord.ncsn);
                    }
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
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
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

    // Validation controller for login input validation
    private loginValidationController: ValidationController<string>;
    
    // Flag to track component destruction
    private isDestroyed = false;
    
    /**
     * Verify login when input field loses focus
     * This is the entry point from the blur event
     */
    verifyLogin(): void {
        this.loginValidationController.handleBlur(this.physAcctObj.loginId || '');
    }
    
    /**
     * Actual login verification logic
     * Called from performLoginValidation when needed
     * @private
     */
    private doVerifyLogin(): void {
        if (this.physAcctObj.loginId != "" && this.physAcctObj.loginId != undefined && this.physAcctObj.loginId != this.userData.loginId) {
            hideModal('#physicalAccountabilityConfirmation');
            showModal('#changeApprovalModel');
        } else {
            hideModal('#physicalAccountabilityConfirmation');
        }
    }
    
    /**
     * Handle debounced login ID input
     * Reduces typing lag by only processing after user stops typing
     * @param value The debounced input value
     */
    onLoginIdChanged(value: string): void {
        // Run outside Angular zone to prevent unnecessary change detection
        this.ngZone.runOutsideAngular(() => {
            // Update model with the debounced value
            this.physAcctObj.loginId = value;
            
            // Handle input via validation controller
            this.loginValidationController.handleInput(value);
            
            // Schedule batched change detection
            this.batchDetectChanges();
        });
    }
    
    /**
     * Performs lightweight validation during typing
     * For immediate feedback without heavy processing
     * @private
     * @param value The current input value to validate
     */
    private performLightweightValidation(value: string): void {
        // Basic validation - just check for emptiness or invalid format
        // This is a lightweight check during typing
        if (!value || value.trim() === '') {
            // Clear related fields if login ID is empty
            if (this.physAcctObj) {
                this.physAcctObj.firstName = '';
                this.physAcctObj.lastName = '';
            }
            
            // Safely update button state
            this.checkOutBtnDisabled = true;
        } else if (this.physAcctObj && value && value.trim().length > 0) {
            // Enable the button if we have valid input
            // But don't do a full server validation yet
            this.checkOutBtnDisabled = false;
        }
        
        // Add visual indicators or messages for validation state
        // but avoid heavy server calls or modal dialogs during typing
    }
    
    /**
     * Handle debounced password input
     * Reduces typing lag by only processing after user stops typing
     */
    onPasswordChanged(value: string): void {
        // Run outside Angular zone to prevent unnecessary change detection
        this.ngZone.runOutsideAngular(() => {
            // Update model with the debounced value
            this.approvalPassword = value;
            
            // Schedule batched change detection
            this.batchDetectChanges();
        });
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
                                    setTimeout(() => {
                                        this.tipSharedService.uiRouter.stateService.go(this.goingToStateWithoutSaving, this.goingToStateParam);
                                    }, 100);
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
