import { AfterViewInit, ChangeDetectionStrategy, Component, OnDestroy, OnInit, viewChild, inject } from '@angular/core';
import { FeatureFlagService } from 'src/sm_client/app/common/featureFlag/featureFlag.service';
import { FeatureFlagKeys } from 'src/sm_client/app/common/featureFlag/feature-flag-keys';
import { TipPivotGridConfig } from 'src/sm_client/app/components/tipBasicComponents/tip-pivot-grid/tip-pivot-grid.types';
import { TipGridConfig, TipGridConfigPreparationParams } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { TipPivotGridHelper } from 'src/sm_client/app/components/tipBasicComponents/tip-pivot-grid/tip-pivot-grid-helper';
import PivotGridDataSource from 'devextreme/ui/pivot_grid/data_source';
import { TipPivotGridComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-pivot-grid/tip-pivot-grid.component';
import { IpInspectCommonController } from '../ipInspectCommon.controller';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import { IpInspectDomain } from '../ipInspect.domain';
import { StateInfoService } from 'src/sm_client/app/common/stateInfoService/stateInfoService.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { IpInspectService } from '../ipInspect.service';
import { ipInspectListService } from './ipInspectList.service';
import { NotificationService } from 'src/sm_client/app/common/notification/notification.service';
import { QueryBuilderConfig, QueryBuilderField, QueryBuilderQueryType, QueryParamsType, QuerySourceType } from 'src/sm_client/app/components/tipBasicComponents/query-builder/query-builder.types';
import { IpTypeParamsDomain } from '../../ipInspectAdministration/ipTypeParams/ipTypeParams.domain';
import { TipGridDataSource } from 'src/sm_client/app/components/tipBasicComponents/grid/gridDataSource.util';
import { ShopFloorExecutionDomain } from '../../shopFloorExecution/shopFloorExecution.domain';
import { isNullOrEmpty, isNullOrUndefined, isObjectNullOrEmpty } from 'src/sm_client/app/utils/objectUtils';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import { listNullOrEmpty } from 'src/sm_client/app/utils/listUtils';
import { QueryRequestDTO } from 'src/sm_client/app/common/dataservice/dto/queryRequestDTO.model';
import CustomStore from 'devextreme/data/custom_store';
import { IPInspectRecord } from 'src/sm_client/app/common/dataservice/dto/iPInspectRecord.model';
import dxDataGrid from 'devextreme/ui/data_grid';
import { QueryBuilderComponent } from 'src/sm_client/app/components/tipBasicComponents/query-builder/query-builder.component';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { LoadResultObject } from 'devextreme/common/data';

@Component({
    templateUrl: './ipInspectList.html',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
    TipPivotGridComponent,
    QueryBuilderComponent,
    CommonModule,
    DxCheckBoxModule,
    GridComponent
  ],
    selector: 'ip-inspect-list'
})
export class IpInspectListComponent extends IpInspectCommonController implements OnInit, OnDestroy, AfterViewInit {
    // TFS 2641094 — gates clearing stale IP header/Result selection on SFE Step Order switch.
    private readonly featureFlagService = inject(FeatureFlagService);
    angularDataService: AngularDataService;
    ipListService: ipInspectListService;
    messageDialogBoxService: MessageDialogBoxService;
    stateInfoService: StateInfoService;
    partHoldChecks: any[];
    ipInspectListgridCanEdit: boolean;
    partOnHold: boolean;
    selectedPartNumber: any;
    selectedDescription: any;
    userHasSkillLevel: boolean;
    selectedPartOnHold: boolean;
    results: any;
    disabledMessage: any;
    pivotGridContainer: string;
    pivotGridGenericName: string;
    passedQuery: any;
    autoLoad: boolean;
    addCol: {[key: string]: QueryBuilderField;};
    queryArg: QueryBuilderConfig;
    sfedomain: any;
    gridContainer: string;
    ipListGenericName: string;
    ipInspectListGridConfig: TipGridConfig<any>;
    goingToStateWithoutSaving: any;
    goingToStateParam: any;
    standardAuditObjectiveAttachSettings: any;
    pivotGridConfig: TipPivotGridConfig = {};
    pivotGridHelper: TipPivotGridHelper;
    pivotDataSource: PivotGridDataSource;
    ipListGridCustomStore: CustomStore;
    isGridContentReadyExecuted: boolean = false;
    pivotGridComponent = viewChild(TipPivotGridComponent);
    dataGrid = viewChild(GridComponent);
    ipInspectListGridHelper: GridHelper;

    constructor(public domain: IpInspectDomain, public ipTypeParamsDomain: IpTypeParamsDomain, public tipSharedService: TipSharedService, public ipInspectService: IpInspectService, ipInspectListService: ipInspectListService, public notificationService: NotificationService, shopFloorExecutionDomain: ShopFloorExecutionDomain, protected router: Router) {
		super('ipInspectList', domain, ipInspectService, ipTypeParamsDomain, tipSharedService, notificationService, router);

        this.angularDataService = tipSharedService.angularDataService;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.stateInfoService = tipSharedService.stateInfoService;
        this.ipListService = ipInspectListService;
        this.domain.externalDomain = shopFloorExecutionDomain;
    }

    ngOnInit(): void {
        super.onInit();
        this.domain.preventIPInspectionCreation = false;
        this.domain.preventIPInspectionCompletion.set(false);
        this.partHoldChecks = [ this.enums.ITEM_MASTER_HOLD.BEGINIPINSPECTION, this.enums.ITEM_MASTER_HOLD.COMPLETEIPINSPECTION ];
        this.ipInspectListgridCanEdit = false;
        this.partOnHold = false;
        this.selectedPartNumber = null;
        this.selectedDescription = null;
        this.userHasSkillLevel = false;
        this.selectedPartOnHold = false;
        this.results = null;
        this.disabledMessage = null;
        this.domain.gridStateInfo.listQueryInitiated  = false;
		this.domain.isPivotGridUpdated = false;
        this.pivotGridContainer = this.enums.GRID_CONTAINERS_GENERIC_NAMES.IP_INSPECT_LIST_PIVOT_CONTAINER;
        this.pivotGridGenericName = this.enums.GRID_CONTAINERS_GENERIC_NAMES.IP_INSPECT_LIST_PIVOT_GENERIC_NAME;
        this.isGridContentReadyExecuted = false;

        if (this.tipSharedService.navigationService.getCurrentParams().data) {
            this.passedQuery = this.tipSharedService.navigationService.getCurrentParams().data.params;
        }

        this.gridContainer = this.enums.GRID_CONTAINERS_GENERIC_NAMES.IP_LIST_GRID_CONTAINER;
        this.ipListGenericName = this.enums.GRID_CONTAINERS_GENERIC_NAMES.IP_LIST_GRID_GENERIC_NAME;
        if ( this.domain.isShopFloorIP() ) {
            if (this.domain.externalDomain) {
                this.domain.externalDomain.tab = 'IP';
                if (this.isDisabledFromSFE()) {
                    this.domain.IPAccess = 'V';
                } else {
                    this.domain.IPAccess = 'E';
                }
            }
            this.domain.locus.set('SFE');
            this.domain.sfePwAdmin = this.domain.externalDomain.sfePwAdmin;
            if ( this.domain.externalDomain.currentOperationInfo?.woOperationStepRecord ) {
                this.domain.step.set(this.domain.externalDomain.currentOperationInfo.woOperationStepRecord);
                this.domain.clockState = this.domain.externalDomain.sfeClockState;
                this.domain.sfeOperation = this.domain.externalDomain.currentOperationInfo;
            }
            if ( this.domain.externalDomain.selectedWorkOrderData ) {
                this.domain.woInfo.set(this.domain.externalDomain.selectedWorkOrderData);
            }
        } else {
            this.autoLoad = !(this.domain.ipInspectListGridData.length > 0 || this.passedQuery );
            this.domain.externalDomain = null;
            this.domain.locus.set('IP');
            this.addCol = {
                "showTrace": { "val": false, "display": "SHOW_TRACE" }
            };
            this.queryArg = {
                "queryType":    'IP',
                "accessName":   '',
                "useDefault":   true,
                "autoLoad":     this.autoLoad,
                "addCol":       this.addCol
            };
        }

        this.subscribeToEventQueueService(this.domain, 'LANGUAGE_READY', () => {
            if (this.domain.dataGrid) {
                this.ipInspectListGridConfig = this.getListGridConfig( this.lang() );
                this.getGridData();
            }
        });

        this.subscribeToEventQueueService(this.domain, 'IP_RECORD_CHANGED', () => {
            this.changeSelectedRow();
        });

        this.subscribeToEventQueueService(this.domain, "RECORD_REFRESHED", () => {
            this.refreshList();
        });
        if(this.domain.isRecordRefreshing) {
            this.refreshList();
            this.domain.isRecordRefreshing = false;
        }
    }

    ngAfterViewInit(): void {
        this.domain.dataGrid = this.dataGrid();
        this.ipInspectListGridHelper = new GridHelper(this.angularDataService, this.gridContainer, this.ipListGenericName, this.dataGrid().getGridInstance());
        this.domain.ipInspectListGridDataSource = new TipGridDataSource(
            this.domain.getOriginalGridData.bind(this.domain),
            this.domain.getCurrentGridResults.bind(this.domain),
            this.domain.getSelectedListRow.bind(this.domain),
            this.domain.getCurrentRecordIndex.bind(this.domain),
            this.domain.setCurrentGridResults.bind(this.domain),
            this.domain.setSelectedListRow.bind(this.domain),
            this.domain.setCurrentRecordIndex.bind(this.domain)
        );

        this.ipInspectListGridConfig = this.getListGridConfig( this.lang() );
        this.pivotGridHelper = new TipPivotGridHelper(this.tipSharedService.angularDataService, this.pivotGridContainer, this.pivotGridGenericName, this.pivotGridComponent().getPivotInstance());
        if (this.domain.isShopFloorIP()) {
            setTimeout(() => { this.dataGrid()?.getGridInstance()?.repaint(); }, 100);
        }

        if (this.domain.shouldPerformOpenQueryOnGridLoad()) {
			this.domain.resetGridStateAfterRecordCreationForOpenQuery(this.domain.dataGrid);
            if (this.domain.isShopFloorIP()) {
                this.getGridData();
            } else {
                this.loadIPListGrid();
            }
		} else if (!this.domain.isShopFloorIP() && this.passedQuery) {
            this.loadIPListGrid(structuredClone(this.passedQuery));
        } else {
            this.getGridData();
        }

        this.activate();
        //check for part hold restrictions
        if ( this.domain.woInfo()?.partNumber ) {
            this.domain.itemMasterControlForm.loadComponent().then(element=>{
                element.getItemMasterHold(this.domain.woInfo().partNumber, this.partHoldChecks, false ).then( result =>{
                    if ( result && result.length > 0 ) {
                        for (const element of result) {
                            if ( element == this.enums.ITEM_MASTER_HOLD.BEGINIPINSPECTION ) {
                                this.domain.preventIPInspectionCreation = true;
                                this.domain.sfeOperation = this.sfedomain.currentOperationInfo;
                            }
                            if ( element == this.enums.ITEM_MASTER_HOLD.COMPLETEIPINSPECTION ) {
                                this.domain.preventIPInspectionCompletion.set(true);
                            }
                        }
                    }
                } );
            })
        }

        if(!listNullOrEmpty(this.domain.currentIpGridResults)) {
            this.checkRecordLockStatusForRefreshingList(this.domain.currentIpGridResults[this.domain.currentIpRecordIndex].ipsn);
        }
    }

    ngOnDestroy(): void {
        if (this.domain.gridStateInfo.selectedHeaderRowIndex != null) {
			this.domain.gridStateInfo.shouldUpdateSelectionOnNextLoad = true;
		}

        super.onDestroy();
    }

    activate () {
        super.activate();
    }

    queryIp($event: QueryParamsType): void {
        this.domain.gridStateInfo.listQueryInitiated = true;
		this.domain.initGridStateInfo();
        this.loadIPListGrid($event.params, $event.querySource);
    }

    clearIpQuery(): void {
        this.domain.qfQuery = null;
    }

    cleanup ( eventType, transitionInfo? ) {
        let doLogout = true;
        switch ( eventType ) {
            case "messageHandler":
                super.cleanup();
                doLogout = false;
                break;
            case "stateChange": {
                this.goingToStateWithoutSaving = transitionInfo.goingToState;
                this.goingToStateParam = transitionInfo.goingToStateParmas;
                if (this.domain.locus() == 'SFE' &&
                    !this.domain.alreadyWarnedForClockOn &&
                    (this.goingToStateWithoutSaving.includes("/app/shopfloorexecution/sfeipinspect")) &&
                    this.userData.businessUnitObj.gBusinessUnitExt.sfeClockOnAutoPrompt === "T" && !this.isDisabledFromSFE()) {
                    doLogout = false;
                    this.domain.tipSfeClockComponent.loadComponent().then(element => {
                        element.runClockOn(this.userData.loginId, this.domain.externalDomain, this.userData).then(result => {
                            this.domain.alreadyWarnedForClockOn = true;
                            if (result.lessSerialValidationFailed) {
                                return;
                            }
                            if ( result.clockedOn ) {
                                this.getClockState();
                            }
                            setTimeout(() => {
                                this.navigate([this.goingToStateWithoutSaving], this.goingToStateParam);
                            }, 100);
                        });
                    });
                    break;
                } else {
                    super.cleanup(eventType, transitionInfo);
                    this.domain.alreadyWarnedForClockOn = false;
                }
                break;
            }
            case "tip:download":
                if ( this.standardAuditObjectiveAttachSettings.viewingDoc ) {
                    this.standardAuditObjectiveAttachSettings.viewingDoc = false;
                    doLogout = false;
                }
                break;
            case "unloadHandler":
                super.cleanup("unloadHandler");
                break;
            case "tip:logout":
                super.cleanup();
                doLogout = false;
                break;
        }
        return doLogout;
    }

    prepareGetGridConfigParams(): TipGridConfigPreparationParams {
        return {
            "isListGrid": true,
            "dataSource": this.ipListGridCustomStore,
            "gridContainer": this.ipInspectGridContainer,
            "gridHelper": this.ipInspectListGridHelper,
            "performTaskAfterQueryFunc": () => this.buildAdditionalGridColumns(),
            "onHeaderSelectionChangedFunc": (data, navigateToRecord) => this.listGridSelect(data, navigateToRecord),
            "isMultiSelect": true
        } as TipGridConfigPreparationParams;
    }

    listGridSelect(rowData: IPInspectRecord, navigateToPage: boolean): void {
        this.domain.currentIpRecordIndex = this.domain.gridStateInfo.selectedHeaderRowIndex;
        this.domain.setSelectedListRow({ ...rowData });

        // Fix Bug 2520210: Update ipSelectRow immediately from list data to ensure header updates
        this.domain.ipSelectRow.set({ ...rowData });
        this.changeSelectedRow(false, navigateToPage);
    }

    getListGridConfig ( lang ) {
        if (!this.domain.dataGrid) {
            return null;
        }
        let gridConfig = this.domain.dataGrid.getDefaultGridConfigWithPagination(this.prepareGetGridConfigParams());
        gridConfig.columns = this.ipListService.getIpInspectListColumns( lang );
        gridConfig.columnAutoWidth = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.editing = {
            'allowUpdating': false,
            'allowDeleting': false,
            'allowAdding':   false,
        };

        gridConfig.height = 510;

        const superOnIninitialized = gridConfig.onInitialized;
		gridConfig.onInitialized = (e) => {
			superOnIninitialized(e);
		}

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            e.component.beginUpdate();
            superOnContentReady(e);
            this.isGridContentReadyExecuted = true;
            e.component.endUpdate();
        };

        const superOnSelectionChanged = gridConfig.onSelectionChanged;
        gridConfig.onSelectionChanged = ( e ) => {
            if(this.isGridContentReadyExecuted) {
                superOnSelectionChanged(e);
                this.domain.allSelectedListRows = e.selectedRowsData;
            }
        };

        gridConfig.toolbar = this.ipInspectListGridHelper.getToolBarConfig(gridConfig.columns);
        gridConfig.toolbar.items.push(GridHelper.getRefreshConfig(this.lang(), this.refreshList.bind(this)));
        gridConfig.toolbar.items.push(GridHelper.activatePivotGrid(this.lang(), this.pivotGridComponent(), (() => this.openPivotGrid())));

        return gridConfig;
    }

    getGridData ( ) {
        if ( this.domain.locus() === 'SFE' ) {
            if ( this.domain.step() ) {
                let params: QueryBuilderQueryType = {};
                let tempCondition = {
                    "relation":   "AND",
                    "conditions": [
                        {
                            "columnValue":    537,
                            "operationValue": "31",
                            "criteriaValue":  [ this.domain.step().workOrder ]
                        },
                        {
                            "columnValue":    520,
                            "operationValue": "1",
                            "criteriaValue":  [ this.domain.step().operationCode ]
                        },
                        {
                            "columnValue":    535,
                            "operationValue": "51",
                            "criteriaValue":  [ this.domain.step().stepOrder ]
                        }
                    ]
                };

                params.queryType = "IP";
                params.conditions = JSON.stringify(tempCondition);
                params.subStepOrder = this.domain.step().stepOrderSub;

                this.domain.ipInspectListGridData = [];
                this.domain.currentIpGridResults = [];
                this.domain.initGridStateInfo();
                this.domain.lastQuery = params;
                this.loadIPListGrid(this.domain.lastQuery, undefined, true);
            }
        } else if (this.domain.lastQuery) {
            this.loadIPListGrid(this.domain.lastQuery);
        }
    }

    resetCurrentSelectedRecordAndIndex() {
        if (isNullOrUndefined(this.domain?.currentIpGridResults) || this.domain?.currentIpGridResults?.length == 0) {
            this.domain.ipSelectRow.set(null);
            this.domain.currentIpRecordIndex = 0;
        } else if (this.featureFlagService.isEnabled(FeatureFlagKeys.IP_CLEAR_STALE_SELECTION_ON_STEP_SWITCH) && this.domain.locus() === 'SFE') {
            // Bug 2641094 (feature-flagged): IpInspectDomain is a root singleton, so ipSelectRow / inspectDetails persist
            // across SFE operation (Step Order) switches. After switching to another operation the list is
            // reloaded for the new step; if the previously selected inspection is not part of that list,
            // clear the stale selection so the "Inspection Seq #" header and the Result tab reset to blank
            // instead of showing the prior operation's inspection. (In non-SFE the query is server-paginated,
            // so currentIpGridResults is only one page and a valid selection may live on another page.)
            const selectedIpsn = this.domain.ipSelectRow()?.ipsn;
            if (!isNullOrUndefined(selectedIpsn)
                && !this.domain.currentIpGridResults.some(record => record.ipsn == selectedIpsn)) {
                this.domain.ipSelectRow.set(null);
                this.domain.currentIpRecordIndex = 0;
                this.domain.inspectDetails.set({ "ipRec": {} });
            }
        }
    }

    loadIPListGrid(params?: QueryBuilderQueryType, qsource?: QuerySourceType, isFromSFE?: boolean) {
        if (isObjectNullOrEmpty(params)) {
            params = { queryType: "IP", conditions: '{}' };
        }
        if (!isNullOrEmpty(qsource) && qsource == 'QF') {
            this.domain.qfQuery = structuredClone(params);
        }
        // 871 is the inspection status field
        if (params.conditions?.includes(':871,')) {
            this.domain.queryCheckBoxData.update(data => ({
                ...data,
                waitingInspection: false,
                startedInspection: false,
                completedInspection: false
            }));
        } else if (!isFromSFE) {
            if (this.passedQuery) {
                this.domain.queryCheckBoxData.update(data => ({
                    ...data,
                    waitingInspection: false,
                    startedInspection: false,
                    completedInspection: false
                }));
            }
            params.waitingInspection = this.domain.queryCheckBoxData().waitingInspection;
            params.startedInspection = this.domain.queryCheckBoxData().startedInspection;
            params.completedInspection = this.domain.queryCheckBoxData().completedInspection;
        }
        this.domain.lastQuery = params;
        this.passedQuery = null;

        if (!listNullOrEmpty(this.domain.dataGrid?.getGridInstance()?.getCombinedFilter())) {
            let loadoption = {filter: this.domain.dataGrid.getGridInstance().getCombinedFilter()};
            params.loadOptions = this.domain.dataGrid.extractValidLoadOptionsAsPlainObject(loadoption);
        }

        if (params.queryType && params.conditions) {
            this.setupCustomStoreForQuery(params);
        } else {

            this.domain.ipInspectListGridData = [];
            this.domain.currentIpGridResults = structuredClone(this.domain.ipInspectListGridData);
            this.domain.ipInspectListGridDataSource.refreshMapSource();
            this.domain.ipSelectRow.set(null);
            this.domain.currentIpRecordIndex = 0;
        }
    }

    setupCustomStoreForQuery(params: QueryBuilderQueryType) {
        if (!this.domain.dataGrid) {
            return;
        }
        this.ipListGridCustomStore = this.domain.dataGrid.setupCustomStoreForQuery(this.domain.getKeyName(), params, (params) => this.performIpListQuery(params));
    }

    performIpListQuery (params: QueryBuilderQueryType, isPivotGridQuery = false): Promise<LoadResultObject> {
        return firstValueFrom(this.ipListService.queryIpList(params as QueryRequestDTO)).then(data => {
            this.domain.isPivotGridUpdated = isPivotGridQuery;
            if (data.message && data.messageType != "INFO") {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else if (!isPivotGridQuery && !params.exportingData) {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                }
                this.domain.ipInspectListGridData = data.records;
                this.domain.currentIpGridResults = structuredClone(this.domain.ipInspectListGridData);
                // this.domain.currentIpInspectInspectionGridData = structuredClone(this.domain.ipInspectListGridData);
                // Performance optimization: Removed unnecessary deep clone (200-400ms per query)
                // currentIpInspectInspectionGridData was incorrectly used for list data (IPInspectRecord[])
                // when it should be for criteria data (InspectionSaveCritDTO[]).
                // getAdditionalGridColumns only reads data, so using currentIpGridResults instead (line 566)
                // this.domain.currentIpInspectInspectionGridData = lodash.cloneDeep(this.domain.ipInspectListGridData);
                this.resetCurrentSelectedRecordAndIndex();
                this.domain.ipInspectListGridDataSource.refreshMapSource();
            }

            return {
				"data":       data.records ?? [],
				"totalCount": data.totalCount ?? 0
			};
        }).catch(err => {
			this.messageDialogBoxService.show(err, this.enums.MESSAGE_DIALOG_BOX.OK);
			return {
				"data":       [],
				"totalCount": 0
			};
		});
    }

    changeSelectedRow (shouldUpdateDatagrid: boolean = false, navigateToPage?) {
        if (!this.domain.dataGrid) {
            return;
        }
        let dataGrid = this.domain.dataGrid.getGridInstance();
        const allSelectedRows = this.domain.getAllSelectedListRows();
        if (dataGrid && shouldUpdateDatagrid) {
            if (allSelectedRows && allSelectedRows.length > 1) {
                dataGrid.selectRows(allSelectedRows, false);
            } else {
                dataGrid.selectRows([this.domain.getSelectedListRow()], false);
            }
            this.scrollToSelectedListRow(dataGrid, this.domain.gridStateInfo.currentPageIndex);
        }
        let inspectionRecord = this.domain.getSelectedListRow();
        if (!isNullOrUndefined(inspectionRecord)) {
            this.domain.currentIpRecordIndex = this.domain.currentIpGridResults.findIndex( item => {
                return item.ipsn == inspectionRecord.ipsn;
            });
            if(this.domain.currentIpRecordIndex >= 0) {
                this.domain.ipSelectRow.set(structuredClone(this.domain.currentIpGridResults[this.domain.currentIpRecordIndex]));
            }
            if(!isNullOrUndefined(navigateToPage) && navigateToPage){
                this.navigateToTab();
            }
        }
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

    updateWaitingInspection(value: boolean): void {
        this.domain.queryCheckBoxData.update(data => ({...data, waitingInspection: value}));
    }

    updateStartedInspection(value: boolean): void {
        this.domain.queryCheckBoxData.update(data => ({...data, startedInspection: value}));
    }

    updateCompletedInspection(value: boolean): void {
        this.domain.queryCheckBoxData.update(data => ({...data, completedInspection: value}));
    }

    refreshList() {
        if (this.domain.lastQuery) {
            this.loadIPListGrid(this.domain.lastQuery);
        }
    }

    setPivotGridConfig() {
        this.pivotGridConfig = TipPivotGridComponent.defaultPivotGridConfig();
        this.pivotGridConfig.stateStoring = this.pivotGridHelper.initGridStateStoring();
    }

    updatePivotDataSource() {
        if (isObjectNullOrEmpty(this.domain.lastQuery)) {
            return;
        }
        const params: QueryBuilderQueryType = {...this.domain.lastQuery, isAllDataRequired: true, requireTotalCount: false};

		this.performIpListQuery(params, true).then((data) => {
			this.pivotDataSource = TipPivotGridComponent.makePivotGridDataSource(data.data, this.buildAdditionalGridColumns());
		})
    }

    openPivotGrid() {
		if(!this.domain.isPivotGridUpdated) {
			this.setPivotGridConfig();
			this.updatePivotDataSource();
		}
	}

    buildAdditionalGridColumns() {
        let dataGrid = this.dataGrid().getGridInstance();
        let columns = this.ipListService.getIpInspectListColumns(this.lang());

        // Performance optimization: Using currentIpGridResults instead of currentIpInspectInspectionGridData
        // getAdditionalGridColumns only reads data (never modifies), so no deep clone needed
        let additionalColumns = GridHelper.getAdditionalGridColumns(this.lang(), dataGrid, this.domain.currentIpGridResults, columns, [ 'IP_TRANSACT_SN' ]);
        additionalColumns = additionalColumns && additionalColumns.length > 0 ? additionalColumns : columns;
        return additionalColumns;
    }

    checkRecordLockStatusForRefreshingList(lockSn) {
        let previouslock = structuredClone(this.domain.lockedByOther());
        let params = {
            "businessUnit": this.userData.businessUnit,
            "loginId":      this.userData.loginId,
            "lockSN":       lockSn,
            "moduleCode":   "IP"
        };
        return firstValueFrom(this.ipInspectService.recordLockStatus(params)).then( data => {
            if (data) {
                if (!(data.isLocked && data.lockedBy != this.userData.loginId) && !(data.isLocked && data.lockedBy == this.userData.loginId) && previouslock) {
                    this.domain.isRecordRefreshing = true;
                    this.domain.dispatchEvent("RECORD_REFRESHED");
                }
                return data;
            }
            return null;
        });
    }
}
