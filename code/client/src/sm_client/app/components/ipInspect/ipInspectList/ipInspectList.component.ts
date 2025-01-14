// LINT_TAG 8A50818263E9D96ED5E07061EDAB257287563C412FD38A37726F53D2834CDB03
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from '@angular/core';

import { gridDoubleClick } from '../../tipBasicComponents/grid/grid.component'

import { TipPivotGridConfig } from '../../tipBasicComponents/tip-pivot-grid/tip-pivot-grid.types';
import { TipGridConfig } from '../../tipBasicComponents/grid/grid.types';
import { GridHelper } from '../../tipBasicComponents/grid/gridHelper.util';
import { GridComponent } from '../../tipBasicComponents/grid/grid.component';
import { TipPivotGridHelper } from '../../tipBasicComponents/tip-pivot-grid/tip-pivot-grid-helper';
import PivotGridDataSource from 'devextreme/ui/pivot_grid/data_source';
import { TipPivotGridComponent } from '../../tipBasicComponents/tip-pivot-grid/tip-pivot-grid.component';
import { IpInspectCommonController } from '../ipInspectCommon.controller';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import { IpInspectDomain } from '../ipInspect.domain';
import { StateInfoService } from 'src/sm_client/app/common/stateInfoService/stateInfoService.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { IpInspectService } from '../ipInspect.service';
import { ipInspectListService } from './ipInspectList.service';
import { NotificationService } from 'src/sm_client/app/common/notification/notification.service';
import { ItemMasterControlFindFormComponent } from '../../common/findFormAngular/itemMasterControlForm/itemMasterControlForm.component';
import { TipSfeClockComponent } from '../../common/tipSfeClockAngular/tipSfeClock.component';
import { QueryBuilderConfig, QueryBuilderField, QueryBuilderQueryType, QueryParamsType, QuerySourceType } from '../../tipBasicComponents/query-builder/query-builder.types';
import { IpTypeParamsDomain } from '../../ipInspectAdministration/ipTypeParams/ipTypeParams.domain';
import { TipGridDataSource } from '../../tipBasicComponents/grid/gridDataSource.util';
import { ShopFloorExecutionDomain } from '../../shopFloorExecution/shopFloorExecution.domain';
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import { listNullOrEmpty } from 'src/sm_client/app/utils/listUtils';

@Component({
    templateUrl: './ipInspectList.html',
    selector: 'ip-inspect-list'
})
export class IpInspectListComponent extends IpInspectCommonController implements OnInit, OnDestroy, AfterViewInit {
    angularDataService: AngularDataService;
    ipListService: ipInspectListService;
    messageDialogBoxService: MessageDialogBoxService;
    stateInfoService: StateInfoService;
    partHoldChecks: any[];
    firstLoad: boolean;
    ipInspectListgridCanEdit: boolean;
    partOnHold: boolean;
    selectedPartNumber: any;
    selectedDescription: any;
    userHasSkillLevel: boolean;
    selectedPartOnHold: boolean;
    results: any;
    disabledMessage: any;
    loadPivotGrid: boolean;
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
    @ViewChild(TipPivotGridComponent) pivotGridComponent: TipPivotGridComponent;
    @ViewChild(ItemMasterControlFindFormComponent) set itemMasterControlFormInit(element: ItemMasterControlFindFormComponent) {
        this.domain.itemMasterControlForm.componentSetter(element);
    }
    @ViewChild(TipSfeClockComponent) set tipSfeClockInit(element: TipSfeClockComponent) {
        this.domain.tipSfeClockComponent.componentSetter(element);
    }
    @ViewChild(GridComponent) dataGrid: GridComponent;
    ipInspectListGridHelper: GridHelper;


    constructor(public domain: IpInspectDomain, public ipTypeParamsDomain: IpTypeParamsDomain, public tipSharedService: TipSharedService,
        public ipInspectService: IpInspectService, ipInspectListService: ipInspectListService,
        public notificationService: NotificationService, shopFloorExecutionDomain: ShopFloorExecutionDomain) {
		super('ipInspectList', domain, ipInspectService, ipTypeParamsDomain, tipSharedService, notificationService);

        this.angularDataService = tipSharedService.angularDataService;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.uiRouter = tipSharedService.uiRouter;
        this.stateInfoService = tipSharedService.stateInfoService;
        this.ipListService = ipInspectListService;
        this.domain.externalDomain = shopFloorExecutionDomain;
    }

    ngOnInit(): void {
        super.onInit();
        this.domain.preventIPInspectionCreation = false;
        this.domain.preventIPInspectionCompletion = false;
        this.partHoldChecks = [ this.enums.ITEM_MASTER_HOLD.BEGINIPINSPECTION, this.enums.ITEM_MASTER_HOLD.COMPLETEIPINSPECTION ];
        this.firstLoad = true;
        this.ipInspectListgridCanEdit = false;
        this.partOnHold = false;
        this.selectedPartNumber = null;
        this.selectedDescription = null;
        this.userHasSkillLevel = false;
        this.selectedPartOnHold = false;
        this.results = null;
        this.disabledMessage = null;
        this.pivotGridContainer = this.enums.GRID_CONTAINERS_GENERIC_NAMES.IP_INSPECT_LIST_PIVOT_CONTAINER;
        this.pivotGridGenericName = this.enums.GRID_CONTAINERS_GENERIC_NAMES.IP_INSPECT_LIST_PIVOT_GENERIC_NAME;
        
        if (this.tipSharedService.uiRouter.globals.params.data) {
            this.passedQuery = this.tipSharedService.uiRouter.globals.params.data.params;
        }
        

        this.gridContainer = this.enums.GRID_CONTAINERS_GENERIC_NAMES.IP_LIST_GRID_CONTAINER;
        this.ipListGenericName = this.enums.GRID_CONTAINERS_GENERIC_NAMES.IP_LIST_GRID_GENERIC_NAME;
        
        $log.info( "locus: ", this.domain.locus );
        if ( this.domain.isShopFloorIP ) {
            // this.domain.externalDomain = shopfloorexecutiondomain;
            if (this.domain.externalDomain) {
                this.domain.externalDomain.tab = 'IP';
                if (this.isDisabledFromSFE()) {
                    this.domain.IPAccess = 'V';
                }
            }
            this.domain.locus = 'SFE';
            this.domain.sfePwAdmin = this.domain.externalDomain.sfePwAdmin;
            if ( this.domain.externalDomain.currentOperationInfo && this.domain.externalDomain.currentOperationInfo.woOperationStepRecord ) {
                this.domain.step = this.domain.externalDomain.currentOperationInfo.woOperationStepRecord;
                this.domain.clockState = this.domain.externalDomain.sfeClockState;
                this.domain.sfeOperation = this.domain.externalDomain.currentOperationInfo;
            }
            if ( this.domain.externalDomain.selectedWorkOrderData ) {
                this.domain.woInfo = this.domain.externalDomain.selectedWorkOrderData;
            } else if ( this.domain.externalDomain.current && this.domain.externalDomain.current.gridResults ) {
                this.domain.woInfo = this.domain.externalDomain.current.gridResults[this.domain.externalDomain.current.recordIndex];
            }
        } else {
            this.autoLoad = (this.domain.ipInspectListGridData.length > 0 || this.passedQuery ) ? false : true;
            this.domain.externalDomain = null;
            this.domain.locus = 'IP';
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
            this.vari = this.angularDataService.returnLanguage();
            this.ipInspectListGridConfig = this.getListGridConfig( this.vari[0] );
            this.getGridData();
        });

        this.subscribeToEventQueueService(this.domain, 'IP_RECORD_CHANGED', () => {
            this.changeSelectedRow();
        });

        // this.subscribeToEventQueueService(this.domain, 'SEND_QB_PREP', () => {
        //     this.domain.dispatchEvent('PREP_QUERYBUILDER', this.queryArg);
        // });

        this.subscribeToEventQueueService(this.domain, "RECORD_REFRESHED", () => {        
            this.refreshList();
        });
        if(this.domain.isRecordRefreshing) {
            this.refreshList();
            this.domain.isRecordRefreshing = false;
        }
    }

    ngAfterViewInit(): void {
        this.loadPivotGrid = true;
        this.domain.dataGrid = this.dataGrid;
        this.ipInspectListGridHelper = new GridHelper(this.angularDataService, this.gridContainer, this.ipListGenericName, this.dataGrid.getGridInstance());
        this.domain.ipInspectListGridDataSource = new TipGridDataSource(
            this.domain.getOriginalGridData.bind(this.domain),
            this.domain.getCurrentGridResults.bind(this.domain),
            this.domain.getSelectedListRow.bind(this.domain),
            this.domain.getCurrentRecordIndex.bind(this.domain),
            this.domain.setCurrentGridResults.bind(this.domain),
            this.domain.setSelectedListRow.bind(this.domain),
            this.domain.setCurrentRecordIndex.bind(this.domain)
        );

        setTimeout(() => {
            this.ipInspectListGridConfig = this.getListGridConfig( this.vari[0] );
            this.loadPivotGrid = true;
            this.pivotGridHelper = new TipPivotGridHelper(this.tipSharedService.angularDataService, this.pivotGridContainer, this.pivotGridGenericName, this.pivotGridComponent.getPivotInstance());
            this.updatePivotDataSource();
            this.setPivotGridConfig();
        }, 100);
        
        if (!this.domain.isShopFloorIP && this.passedQuery) {
            this.loadIPListGrid(lodash.cloneDeep(this.passedQuery));
        } else {
            this.getGridData();
        }
        
        this.activate();
        //check for part hold restrictions
        if ( this.domain && this.domain.woInfo && this.domain.woInfo.partNumber ) {
            this.domain.itemMasterControlForm.loadComponent().then(element=>{
                element.getItemMasterHold(this.domain.woInfo.partNumber, this.partHoldChecks, false ).then( result =>{
                    if ( result && result.length > 0 ) {
                        for ( let i = 0; i < result.length; i++ ) {
                            if ( result[i] == this.enums.ITEM_MASTER_HOLD.BEGINIPINSPECTION ) {
                                this.domain.preventIPInspectionCreation = true;
                                this.domain.sfeOperation = this.sfedomain.currentOperationInfo;
                            }
                            if ( result[i] == this.enums.ITEM_MASTER_HOLD.COMPLETEIPINSPECTION ) {
                                this.domain.preventIPInspectionCompletion = true;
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
        super.onDestroy();
    }

    activate () {
        super.activate();
    }

    queryIp($event: QueryParamsType): void {
        this.loadIPListGrid($event.params, $event.querySource);
    }

    clearIpQuery(): void {
        this.domain.qfQuery = null;
    }

    cleanup ( eventType, transitionInfo? ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "messageHandler":
                super.cleanup();
                doLogout = false;
                break;
            case "stateChange": {
                this.goingToStateWithoutSaving = transitionInfo.goingToState;
                this.goingToStateParam = transitionInfo.goingToStateParmas;
                if (this.domain.locus == 'SFE' &&
                    !this.domain.alreadyWarnedForClockOn &&
                    (this.goingToStateWithoutSaving.includes("app.shopfloorexecution.sfeipinspect")) &&
                    this.userData.businessUnitObj.gBusinessUnitExt.sfeClockOnAutoPrompt === "T" && !this.isDisabledFromSFE()) {
                    doLogout = false;
                    this.domain.tipSfeClockComponent.loadComponent().then(element => {
                        element.runClockOn(this.userData.loginId, this.domain.externalDomain, this.userData).then(result => {
                            this.domain.alreadyWarnedForClockOn = true;
                            $log.info("ipOpenSfeClockOnCheck", result.clockedOn);
                            if (result.lessSerialValidationFailed) {
                                return;
                            }
                            if ( result.clockedOn ) {
                                this.getClockState();
                            }
                            setTimeout(() => {
                                this.uiRouter.stateService.go(this.goingToStateWithoutSaving, this.goingToStateParam);
                            }, 100);
                        });
                    });
                    break;
                } else {
                    super.cleanup(eventType, transitionInfo);
                    this.domain.alreadyWarnedForClockOn = false;
                    $log.info( "goingtostate=", this.goingToStateWithoutSaving );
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

    getListGridConfig ( lang ) {
        let gridConfig = GridComponent.getGridDefaultConfig(this.gridContainer); //Load default config from Grid Component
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


        gridConfig.selection = {
            "mode": 'multiple'
        };

        gridConfig.paging.enabled = false;

        gridConfig.height = 510;

        gridConfig.scrolling.mode = 'virtual';
        gridConfig.scrolling.columnRenderingMode = 'standard';
        gridConfig.scrolling.rowRenderingMode = 'virtual';
        gridConfig.scrolling.preloadEnabled = true;
        gridConfig.scrolling.renderAsync = true;

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
             $log.info('onContentReady');
            e.component.beginUpdate();
            if (superOnContentReady) {
                superOnContentReady(e);
            }
            this.domain.ipInspectListGridDataSource.initializeSelectionOnContentReady(e.component, {
                forceSelection: true,
                changeRecordSelection: this.changeSelectedRow.bind(this)
            });
            this.domain.ipInspectListGridDataSource.applyFilterAndSortingChanges(e.component, {
                changeRecordSelection: this.changeSelectedRow.bind(this)
            });
            e.component.endUpdate();
            this.domain.ipInspectListGridDataSource.storeState(e.component, this.domain.setGridSetting.bind(this.domain))
        };
          
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            this.domain.allSelectedListRows = e.selectedRowsData;
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter' && e.key) {
                this.domain.ipSelectRow = e.data;
                this.domain.currentIpRecordIndex = this.domain.currentIpGridResults.findIndex( item => {
                    return item.ipsn == this.domain.ipSelectRow.ipsn;
                });
                this.changeSelectedRow();
                if (gridDoubleClick(e)) {
                    this.navigateToTab();
                }
            }
        };
        gridConfig.stateStoring = this.ipInspectListGridHelper.initGridStateStoring(this.domain.getGridSetting());
        gridConfig.toolbar = this.ipInspectListGridHelper.getToolBarConfig(gridConfig.columns);
        gridConfig.toolbar.items.push(GridHelper.getRefreshConfig(this.vari[0], this.refreshList.bind(this)));
        gridConfig.toolbar.items.push(GridHelper.activatePivotGrid(this.vari[0], this.pivotGridComponent));

        return gridConfig;
    }

    getGridData ( ) {
        if ( this.domain.locus === 'SFE' ) {
            if ( this.domain.step ) {
                let params = {
                    "workOrder":    this.domain.step.workOrder,
                    "operation":    this.domain.step.operationCode,
                    "stepOrder":    this.domain.step.stepOrder,
                    "stepOrderSub": this.domain.step.stepOrderSub
                };
                this.ipListService.getIpInspectionListing( params ).subscribe( data => {
                    $log.info( 'IpInspectList Received: ', data );
                    if ( data.message ) {
                        // error message
                        this.warningMessage = this.getVariMessage(data.message);
                        this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.pivotGridConfig = {};
                        this.loadPivotGrid = false;
                        this.domain.ipInspectListGridData = data.records;
                        this.domain.currentIpGridResults = lodash.cloneDeep(this.domain.ipInspectListGridData);
                        this.domain.ipInspectListGridDataSource.refreshMapSource();
                        this.domain.currentIpInspectInspectionGridData = lodash.cloneDeep(this.domain.ipInspectListGridData);
                        this.updatePivotDataSource();
                        this.resetCurrentSelectedRecordAndIndex();
                        if ( this.domain.ipInspectListGridData.length > 0 ) {
                            this.domain.currentIpRecordIndex = 0;
                            this.firstLoad = true;
                        }
                        // setTimeout(() => {
                        //     this.loadPivotGrid = true;
                        //     this.setPivotGridConfig();
                        // }, 100);
                    }
                } );
            }
        } else if (this.domain.lastQuery) {
            this.loadIPListGrid(this.domain.lastQuery);
        }
    }

    resetCurrentSelectedRecordAndIndex() {
        let index = this.domain.currentIpGridResults.findIndex( item => {
            return item.ipsn == this.domain.ipSelectRow.ipsn;});
        if (!this.domain.ipSelectRow || index< 0) {
            this.domain.ipSelectRow = null;
            this.domain.currentIpRecordIndex = 0;
        } else {
            this.domain.currentIpRecordIndex = index;
        }
    }

    loadIPListGrid(params: QueryBuilderQueryType, qsource?: QuerySourceType) {
        if (!params) {
            params = {};
        }
        if (qsource == 'QF') {
            this.domain.qfQuery = lodash.cloneDeep(params);
        }

        // 871 is the inspection status field
        if (params.conditions && params.conditions.includes(':871,')) {
            this.domain.queryCheckBoxData.waitingInspection = false;
            this.domain.queryCheckBoxData.startedInspection = false;
            this.domain.queryCheckBoxData.completedInspection = false;
        } else {
            if (this.passedQuery) {
                this.domain.queryCheckBoxData.waitingInspection = false;
                this.domain.queryCheckBoxData.startedInspection = false;
                this.domain.queryCheckBoxData.completedInspection = false;
            }
            params.waitingInspection = this.domain.queryCheckBoxData.waitingInspection;
            params.startedInspection = this.domain.queryCheckBoxData.startedInspection;
            params.completedInspection = this.domain.queryCheckBoxData.completedInspection;
        }
        this.domain.lastQuery = params;
        this.passedQuery = null;
        if (params.queryType && params.conditions) {
            this.ipListService.queryIpList(params).subscribe(data => {
                $log.info("queryIpList result: ", data);
                if (data.message && data.messageType != "INFO") {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.message) {
                        this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                    }
                    this.pivotGridConfig = {};
                    this.loadPivotGrid = false;
                    this.domain.ipInspectListGridData = data.records;
                    this.domain.currentIpGridResults = lodash.cloneDeep(this.domain.ipInspectListGridData);
                    this.domain.currentIpInspectInspectionGridData = lodash.cloneDeep(this.domain.ipInspectListGridData);
                    this.domain.ipInspectListGridDataSource.refreshMapSource();
                    this.updatePivotDataSource();
                    if (this.domain.currentIpGridResults.length > 0) {
                        this.resetCurrentSelectedRecordAndIndex();
                        this.firstLoad = true;
                        this.changeSelectedRow();
                    }
                    // setTimeout(() => {
                    //     this.loadPivotGrid = true;
                    //     this.setPivotGridConfig();
                    // }, 100);
                }
            });
        } else {
            this.pivotGridConfig = {};
            this.loadPivotGrid = false;
            this.domain.ipInspectListGridData = [];
            this.domain.currentIpGridResults = lodash.cloneDeep(this.domain.ipInspectListGridData);
            this.domain.ipInspectListGridDataSource.refreshMapSource();
            this.updatePivotDataSource();
            this.domain.ipSelectRow = null;
            this.domain.currentIpRecordIndex = 0;
            this.firstLoad = true;
            // setTimeout(() => {
            //     this.loadPivotGrid = true;
            //     this.setPivotGridConfig();
            // }, 100);
        }
        this.domain.dataGrid.getGridInstance().state(this.domain.getGridSetting());
    }

    changeSelectedRow () {
        let dataGrid = this.domain.dataGrid.getGridInstance();
        dataGrid.selectRows( [ this.domain.ipSelectRow ], false );
        if (!objectIsEmpty(this.domain.currentIpGridResults)) {
            GridHelper.scrollToSelectedListRowAndPage(dataGrid,  this.domain.getCurrentRecordIndex(), this.domain.getSelectedListRow());
        }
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
        this.pivotDataSource = TipPivotGridComponent.makePivotGridDataSource(this.domain.currentIpInspectInspectionGridData,
            this.buildAdditionalGridColumns());
    }

    buildAdditionalGridColumns() {
        let dataGrid = this.dataGrid.getGridInstance();
        let columns = this.ipListService.getIpInspectListColumns(this.vari[0]);

        let additionalColumns = GridHelper.getAdditionalGridColumns(this.vari[0], dataGrid, this.domain.currentIpInspectInspectionGridData, columns, [ 'IP_TRANSACT_SN' ]);
        additionalColumns = additionalColumns && additionalColumns.length > 0 ? additionalColumns : columns;
        return additionalColumns;
    }

    checkRecordLockStatusForRefreshingList(lockSn) {
        let previouslock = lodash.cloneDeep(this.domain.lockedByOther);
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
