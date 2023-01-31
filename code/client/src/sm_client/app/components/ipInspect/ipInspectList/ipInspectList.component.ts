// LINT_TAG 8A50818263E9D96ED5E07061EDAB257287563C412FD38A37726F53D2834CDB03
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from '@angular/core';

import IpInspectController from '../ipInspect.controller';
import GridController from '../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, gridDoubleClick, activatePivotGrid, updatePivotGridConfig } from '../../grid/grid.controller';
import { checkItemMasterControl } from '../../common/itemMasterControlForm/itemMasterControlForm.controller';
import { runClockOn } from '../../common/sfeClock/sfeClock.controller';

import { TipPivotGridConfig } from '../../tipBasicComponents/tip-pivot-grid/tip-pivot-grid.types';
import { NcPwadmin } from 'src/sm_client/app/common/dataservice/domain/ncPwadmin.model';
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
import { NotificationService } from 'src/sm_client/app/common/notification/notification.svc';
import { ItemMasterControlFindFormComponent } from '../../common/findFormAngular/itemMasterControlForm/itemMasterControlForm.component';
import { TipSfeClockComponent } from '../../common/tipSfeClockAngular/tipSfeClock.component';
import { QueryBuilderConfig, QueryBuilderField, QueryParamsType } from '../../tipBasicComponents/query-builder/query-builder.types';
import { IpTypeParamsDomain } from '../../ipInspectAdministration/IpTypeParams/ipTypeParams.domain';
import { TipGridDataSource } from '../../tipBasicComponents/grid/gridDataSource.util';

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
    pivotGridConfig: TipPivotGridConfig;
    goingToStateWithoutSaving: any;
    goingToStateParam: any;
    standardAuditObjectiveAttachSettings: any;
    findFormLoaded: any;
    pivotGridHelper: TipPivotGridHelper;
    pivotGridDataSource: PivotGridDataSource;
    @ViewChild(ItemMasterControlFindFormComponent) set itemMasterControlFormInit(element: ItemMasterControlFindFormComponent) {
        this.domain.itemMasterControlForm.componentSetter(element);
    }
    @ViewChild(TipSfeClockComponent) set tipSfeClockInit(element: TipSfeClockComponent) {
        this.domain.tipSfeClockComponent.componentSetter(element);
    }
    @ViewChild(GridComponent) dataGrid: GridComponent;
    ipInspectListGridHelper: GridHelper;


    // TODO: Needs shopfloordomain injection
    constructor(public domain: IpInspectDomain, public ipTypeParamsDomain: IpTypeParamsDomain, public tipSharedService: TipSharedService,
        public ipInspectService: IpInspectService, ipInspectListService: ipInspectListService,
        public notificationService: NotificationService) {
		super('ipInspectList', domain, ipInspectService, ipTypeParamsDomain, tipSharedService, notificationService);

        this.angularDataService = tipSharedService.angularDataService;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.uiRouter = tipSharedService.uiRouter;
        this.stateInfoService = tipSharedService.stateInfoService;
        this.ipListService = ipInspectListService;
        // this.domain.externalDomain = shopFloorExecutionDomain;
    }

    ngOnInit(): void {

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
        this.loadPivotGrid = true;
        this.pivotGridContainer = this.enums.IP_INSPECT_LIST_PIVOT_CONTAINER;
        this.pivotGridGenericName = this.enums.IP_INSPECT_LIST_PIVOT_GENERIC_NAME;

        if (this.tipSharedService.stateInfoService.stateInfo?.currentStateParams) {
            this.passedQuery = this.tipSharedService.stateInfoService.stateInfo.currentStateParams;
        }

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

            if (this.passedQuery) {
                this.loadIPListGrid(lodash.cloneDeep(this.passedQuery));
            }
        }
        $log.info( "locus: ", this.domain.locus );

        //check for part hold restrictions
        if ( this.domain && this.domain.woInfo && this.domain.woInfo.partNumber ) {
            this.domain.itemMasterControlForm.loadComponent().then(element=>{
                element.showFindForm(this.domain.woInfo.partNumber, this.partHoldChecks, false ).then( result =>{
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
        this.gridContainer = this.enums.IP_LIST_GRID_CONTAINER;
        this.ipListGenericName = this.enums.IP_LIST_GRID_GENERIC_NAME;

        // this.domain.ipMapSource = new DevExpress.data.DataSource( {
        //     "store":    this.domain.ipInspectListGridData,
        //     "paginate": false
        // } );


        // if ( this.vari ) {
        //     this.ipInspectListGridConfig = this.getListGridConfig( this.vari[0] );
        //     this.getGridData();
        // } else {
        // }
        this.subscribeToEventQueueService(this.domain, 'LANGUAGE_READY', () => {
            this.vari = this.dataService.returnLanguage();
            this.ipInspectListGridConfig = this.getListGridConfig( this.vari[0] );
            this.getGridData();
        });

        

        this.activate();

        // $scope.$on( 'tip:logout', ( event ) => {
        //     $log.info( "auditident tip:logout", event );
        //     this.removeOrAddListeners( false );
        //     var doLogout = this.cleanup( "tip:logout" );
        //     if ( angular.isUndefined( doLogout ) ) {
        //         doLogout = true;
        //     }
        //     if ( doLogout ) {
        //         this.logout( true );
        //     } else {
        //         this.springlogout();
        //     }
        // } );

        this.subscribeToEventQueueService(this.domain, 'IP_RECORD_CHANGED', () => {
            this.changeSelectedRow();
        });

        this.subscribeToEventQueueService(this.domain, 'SEND_QB_PREP', () => {
            // this.tipSharedService.rootScope.$broadCast('PREP_QUERYBUILDER', this.queryArg);
            this.domain.dispatchEvent('PREP_QUERYBUILDER', this.queryArg);
        });
    }

    ngAfterViewInit(): void {
        // this.findFormLoaded["pivotGrid"] = true;
        this.domain.dataGrid = this.dataGrid;
        this.ipInspectListGridHelper = new GridHelper(this.dataService, this.gridContainer, this.ipListGenericName, this.dataGrid.getGridInstance());
        this.domain.ipInspectListGridDataSource = new TipGridDataSource(
            this.domain.getOriginalGridData.bind(this.domain),
            this.domain.getCurrentGridResults.bind(this.domain),
            this.domain.getSelectedListRow.bind(this.domain),
            this.domain.getCurrentRecordIndex.bind(this.domain),
            this.domain.setCurrentGridResults.bind(this.domain),
            this.domain.setSelectedListRow.bind(this.domain),
            this.domain.setCurrentRecordIndex.bind(this.domain)
        );

        this.ipInspectListGridConfig = this.getListGridConfig( this.vari[0] );
        this.getGridData();
        // setTimeout(() => {
        //     this.setPivotGridConfig();
        // }, 100);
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

                    this.domain.tipSfeClockComponent.loadComponent().then(element => {
                        element.runClockOn(this.userData.loginId, this.domain.externalDomain, this).then(result => {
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

        //TODO: find missing options (3) params below
        // gridConfig.renderAsync = true;
        gridConfig.scrolling.mode = 'virtual';
        // gridConfig.preloadEnabled = true;
        gridConfig.scrolling.columnRenderingMode = 'virtual';
        // gridConfig.scrolling.rowRenderingMode = 'virtual';

        // TODO: Needs generic gridhelper usage
        // let superOnContentReady = gridConfig.onContentReady;
        // gridConfig.onContentReady = ( e ) => {
        //     $log.info( 'onContentReady', e );
        //     superOnContentReady( e, true );
        //     let dataGrid = e.component;

        //     // if (this.$state.previousState.name.includes("app.dashboard") && this.domain.ipInspectListGridData.length == 1) {
        //     //     this.domain.ipSelectRow = this.domain.ipInspectListGridData[0];
        //     //     this.navigateToIdentTab();
        //     // }

        //     let filter = dataGrid.getCombinedFilter();
        //     $log.info( 'filter', filter );
        //     let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;

        //     let lastSelectedRow = this.domain.ipSelectRow;
        //     let keys = dataGrid.getSelectedRowKeys();
        //     if ( keys.length == 0 && lastSelectedRow == null ) {
        //         dataGrid.selectRowsByIndexes( 0 );
        //         this.domain.ipSelectRow = dataGrid.getSelectedRowsData( 0 )[0];
        //         this.domain.currentIpRecordIndex = 0;
        //     }

        //     this.domain.ipMapSource.filter( filter ? filter : null );
        //     this.domain.ipMapSource.sort( sortOptions ? sortOptions : null );

        //     this.domain.currentIpGridResults = this.domain.ipMapSource.store()._array.slice();

        //     if ( filter || sortOptions ) {
        //         this.domain.ipMapSource.load()
        //             .done( function ( items ) {
        //                 $log.info( 'My filtered datasource', items );
        //                 this.domain.currentIpGridResults = items;
        //                 this.domain.currentIpRecordIndex = this.domain.currentIpGridResults.findIndex( item => {
        //                     return this.domain.ipSelectRow && item.ipsn == this.domain.ipSelectRow.ipsn;
        //                 });
        //             } );
        //     } else {
        //         this.domain.currentIpRecordIndex = this.domain.currentIpGridResults.findIndex( item => {
        //             return this.domain.ipSelectRow && item.ipsn == this.domain.ipSelectRow.ipsn;
        //         });
        //     }
        // };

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
                //this.navigateToTab();
                if (gridDoubleClick(e)) {
                    this.navigateToTab();
                }
            }
        };
        gridConfig.stateStoring = this.ipInspectListGridHelper.initGridStateStoring(this.domain.getGridSetting());
        gridConfig.toolbar = this.ipInspectListGridHelper.getToolBarConfig(gridConfig.columns);
        //TODO: user gridhelper statestoring and toolbar
        // gridConfig.stateStoring = initGridStateStoring( this, this.gridContainer, this.ipListGenericName );
        // TODO: Add toolbar
        // gridConfig.onToolbarPreparing = ( e ) => {
        //     getToolBarConfig( e, this, this.gridContainer, this.ipListGenericName, this.gridConfigList, this.vari[0] );

        //     let mr = {
        //         "location": "after",
        //         "widget":   "dxButton",
        //         "options":  {
        //             "hint":    this.vari[0].REFRESH,
        //             "icon":    "refresh",
        //             "onClick": () => {
        //                 this.refreshList();
        //             }
        //         }
        //     };
        //     e.toolbarOptions.items.push(mr);

        //     // TODO: Needs Pivot grid button addition
        //     // Add pivot grid button
        //     // activatePivotGrid(e, this.vari[0], this.findFormLoaded, this.pivotGridContainer);
        // };

        return gridConfig;
    }

    getGridData ( ) {
        var self = this;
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
                        // this.domain.ipMapSource = new DevExpress.data.DataSource( {
                        //     "store":    this.domain.ipInspectListGridData,
                        //     "paginate": false
                        // } );
                        this.domain.ipSelectRow = null;
                        if ( this.domain.ipInspectListGridData.length > 0 ) {
                            this.domain.currentIpRecordIndex = 0;
                            this.firstLoad = true;
                        }
                        setTimeout(() => {
                            this.loadPivotGrid = true;
                            this.setPivotGridConfig();
                        }, 100);
                    }
                } );
            }
        } else if (this.domain.lastQuery) {
            this.loadIPListGrid(this.domain.lastQuery);
        }
    }

    loadIPListGrid(params, qsource?) {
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
                    this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.message) {
                        this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                    }
                    this.pivotGridConfig = {};
                    this.loadPivotGrid = false;
                    this.domain.ipInspectListGridData = data.records;
                    this.domain.currentIpGridResults = lodash.cloneDeep(this.domain.ipInspectListGridData);
                    // this.domain.ipMapSource = new DevExpress.data.DataSource({
                    //     "store":    this.domain.ipInspectListGridData,
                    //     "paginate": false
                    // });
                    if (this.domain.currentIpGridResults.length > 0) {
                        //this.domain.ipSelectRow = null;
                        this.domain.ipSelectRow = this.domain.currentIpGridResults[0];
                        this.domain.currentIpRecordIndex = 0;
                        this.firstLoad = true;
                        this.changeSelectedRow();
                    }
                    setTimeout(() => {
                        this.loadPivotGrid = true;
                        this.setPivotGridConfig();
                    }, 100);
                }
            });
        } else {
            this.pivotGridConfig = {};
            this.loadPivotGrid = false;
            this.domain.ipInspectListGridData = [];
            this.domain.currentIpGridResults = lodash.cloneDeep(this.domain.ipInspectListGridData);
            // this.domain.ipMapSource = new DevExpress.data.DataSource({
            //     "store":    this.domain.ipInspectListGridData,
            //     "paginate": false,
            // });
            this.domain.ipSelectRow = null;
            this.domain.currentIpRecordIndex = 0;
            this.firstLoad = true;
            setTimeout(() => {
                this.loadPivotGrid = true;
                this.setPivotGridConfig();
            }, 100);
        }
    }

    changeSelectedRow () {
        let dataGrid = this.domain.dataGrid.getGridInstance();
        dataGrid.selectRows( [ this.domain.ipSelectRow ], false );
        if (!this.objectIsEmpty(this.domain.currentIpGridResults)) {
            GridHelper.scrollToSelectedListRowAndPage(dataGrid,  this.domain.getCurrentRecordIndex(), this.domain.getSelectedListRow());
        }
    }

    refreshList() {
        if (this.domain.lastQuery) {
            this.loadIPListGrid(this.domain.lastQuery);
        }
    }

    setPivotGridConfig() {
        // let columns = this.buildAdditionalGridColumns();
        // this.pivotGridConfig = updatePivotGridConfig(this.domain.ipInspectListGridData, this.pivotGridContainer, this, this.gridConfigList, this.pivotGridGenericName, columns);
        // this.pivotGridConfig.stateStoring = initGridStateStoring(this, this.pivotGridContainer, this.pivotGridGenericName);
    }

    buildAdditionalGridColumns() {
        let dataGrid = getGridInstance(this.gridContainer);
        let columns = this.ipListService.getIpInspectListColumns(this.vari[0]);

        let additionalColumns = GridHelper.getAdditionalGridColumns(this.vari[0], dataGrid, this.domain.ipInspectListGridData, columns, [ 'IP_TRANSACT_SN' ]);
        additionalColumns = additionalColumns && additionalColumns.length > 0 ? additionalColumns : columns;
        return additionalColumns;
    }
}
