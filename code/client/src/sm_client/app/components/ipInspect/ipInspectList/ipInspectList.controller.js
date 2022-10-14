// LINT_TAG E6CC9FEB7D15F157CD672F2B188B4DAEB3EED602AF42496EB4DB770538321A60
'use strict';
import $log from 'hlog';
import IpInspectController from '../ipInspect.controller';
import GridController from '../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, gridDoubleClick, activatePivotGrid, updatePivotGridConfig } from '../../grid/grid.controller';
import { checkItemMasterControl } from '../../common/itemMasterControlForm/itemMasterControlForm.controller';
import { runClockOn } from '../../common/sfeClock/sfeClock.controller';

class IpInspectListController extends IpInspectController {
    constructor ( ipInspectListService, dataService, $state, ipinspectdomain, $stateParams, $q, $scope, $location, $timeout, shopfloorexecutiondomain, messageDialogBoxService, notificationService ) {
        super( 'ipInspectList', dataService, ipinspectdomain, ipInspectListService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService, notificationService );

        this.$stateParams = $stateParams;
        $log.info( "IPInspect Constructor for[", name, "]" );

        this.domain = ipinspectdomain;
        this.$scope = $scope;
        this.messageDialogBoxService = messageDialogBoxService;

        this.domain.preventIPInspectionCreation = false;
        this.domain.preventIPInspectionCompletion = false;
        this.partHoldChecks = [ this.enums.ITEM_MASTER_HOLD.BEGINIPINSPECTION, this.enums.ITEM_MASTER_HOLD.COMPLETEIPINSPECTION ];
        this.firstLoad = true;
        this.parentScope = $scope.$parent.$parent.vm;
        this.ipListService = ipInspectListService;
        //this.ipInspectListGridContainer = 'ipInspectListGridContainer';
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

        if (this.$stateParams.data) {
            this.passedQuery = this.$stateParams.data.params;
        }

        if ( this.domain.isShopFloorIP ) {
            this.domain.externalDomain = shopfloorexecutiondomain;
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
            this.addCol = {};
            this.addCol.showTrace = { "val": false, "display": "SHOW_TRACE" };
            this.queryArg = {
                "queryType":    'IP',
                "accessName":   '',
                "useDefault":   true,
                "loadFunction": this.loadIPListGrid,
                "autoLoad":     this.autoLoad,
                "ctx":          this,
                "addCol":       this.addCol
            };

            if (this.passedQuery) {
                this.loadIPListGrid(angular.copy(this.passedQuery));
            }
        }
        $log.info( "locus: ", this.domain.locus );

        //check for part hold restrictions
        if ( this.domain && this.domain.woInfo && this.domain.woInfo.partNumber ) {
            checkItemMasterControl( this, this.domain.woInfo.partNumber, this.partHoldChecks, false ).then( result =>{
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
        }
        this.gridContainer = this.enums.IP_LIST_GRID_CONTAINER;
        this.ipListGenericName = this.enums.IP_LIST_GRID_GENERIC_NAME;

        this.domain.ipMapSource = new DevExpress.data.DataSource( {
            "store":    this.domain.ipInspectListGridData,
            "paginate": false
        } );

        var self = this;
        if ( this.vari ) {
            this.ipInspectListGridConfig = this.getListGridConfig( this.vari[0] );
            this.getGridData();
        } else {
            $scope.$on( 'LANGUAGE_READY', function () {
                self.vari = self.dataService.returnLanguage();
                self.ipInspectListGridConfig = self.getListGridConfig( self.vari[0] );
                self.getGridData();
            } );
            this.timeout(() => {
                this.setPivotGridConfig();
            }, 100);
        }

        this.activate();

        $scope.$on( 'tip:logout', ( event ) => {
            $log.info( "auditident tip:logout", event );
            this.removeOrAddListeners( false );
            var doLogout = this.cleanup( "tip:logout" );
            if ( angular.isUndefined( doLogout ) ) {
                doLogout = true;
            }
            if ( doLogout ) {
                this.logout( true );
            } else {
                this.springlogout();
            }
        } );

        $scope.$on( 'IP_RECORD_CHANGED', function () {
            self.changeSelectedRow();
        } );

        $scope.$on('SEND_QB_PREP', function () {
            $log.info("Broadcast for prep_querybuilder");
            $scope.$broadcast("PREP_QUERYBUILDER", self.queryArg);
        });
    }

    activate () {
        super.activate();
    }

    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "messageHandler":
                super.cleanup();
                doLogout = false;
                break;
            case "stateChange": {
                this.goingToStateWithoutSaving = super.getGoingToState();
                this.goingToStateParam = super.getGoingToStateParams();
                if (event && this.domain.locus == 'SFE' &&
                        !this.domain.alreadyWarnedForClockOn &&
                        (this.goingToStateWithoutSaving.includes("app.shopfloorexecution.sfeipinspect")) &&
                        this.userData.businessUnitObj.gBusinessUnitExt.sfeClockOnAutoPrompt === "T" && !this.isDisabledFromSFE()) {
                    this.doExtendChecks = true;
                    runClockOn( this.userData.loginId, this.domain.externalDomain, this).then( result => {
                        this.domain.alreadyWarnedForClockOn = true;
                        $log.info("ipOpenSfeClockOnCheck", result.clockedOn);
                        if (result.lessSerialValidationFailed) {
                            return;
                        }
                        if ( result.clockedOn ) {
                            this.getClockState();
                        }
                        this.timeout(() => {
                            this.$state.go(this.goingToStateWithoutSaving, this.goingToStateParam);
                        }, 100);
                    });
                    event.preventDefault();
                    break;
                } else {
                    super.cleanup();
                    this.domain.alreadyWarnedForClockOn = false;
                    $log.info( "goingtostate=", this.goingToStateWithoutSaving );
                    doLogout = false;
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
        var self = this;
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.ipListService.getIpInspectListColumns( lang );
        gridConfig.columnAutoWidth = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.bindingOptions = {
            "dataSource":            'vm.results',
            'editing.allowUpdating': false,
            'editing.allowDeleting': false,
            'editing.allowAdding':   false,
        };
        gridConfig.selection = {
            "mode": 'multiple'
        };

        gridConfig.paging.enabled = false;

        gridConfig.height = 510;

        gridConfig.renderAsync = true;
        gridConfig.scrolling.mode = 'virtual';
        gridConfig.preloadEnabled = true;
        gridConfig.scrolling.columnRenderingMode = 'virtual';
        gridConfig.scrolling.rowRenderingMode = 'virtual';

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady( e, true );
            let dataGrid = e.component;

            if (this.$state.previousState.name.includes("app.dashboard") && self.domain.ipInspectListGridData.length == 1) {
                self.domain.ipSelectRow = self.domain.ipInspectListGridData[0];
                self.navigateToIdentTab();
            }

            let filter = dataGrid.getCombinedFilter();
            $log.info( 'filter', filter );
            let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;

            let lastSelectedRow = this.domain.ipSelectRow;
            let keys = dataGrid.getSelectedRowKeys();
            if ( keys.length == 0 && lastSelectedRow == null ) {
                dataGrid.selectRowsByIndexes( 0 );
                self.domain.ipSelectRow = dataGrid.getSelectedRowsData( 0 )[0];
                self.domain.currentIpRecordIndex = 0;
            }

            this.domain.ipMapSource.filter( filter ? filter : null );
            this.domain.ipMapSource.sort( sortOptions ? sortOptions : null );

            this.domain.currentIpGridResults = this.domain.ipMapSource.store()._array.slice();

            if ( filter || sortOptions ) {
                this.domain.ipMapSource.load()
                    .done( function ( items ) {
                        $log.info( 'My filtered datasource', items );
                        self.domain.currentIpGridResults = items;
                        self.domain.currentIpRecordIndex = self.domain.currentIpGridResults.findIndex( item => {
                            return self.domain.ipSelectRow && item.ipsn == self.domain.ipSelectRow.ipsn;
                        });
                    } );
            } else {
                self.domain.currentIpRecordIndex = self.domain.currentIpGridResults.findIndex( item => {
                    return self.domain.ipSelectRow && item.ipsn == self.domain.ipSelectRow.ipsn;
                });
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            this.domain.allSelectedListRows = e.selectedRowsData;
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter' && e.key) {
                self.domain.ipSelectRow = e.data;
                self.domain.currentIpRecordIndex = self.domain.currentIpGridResults.findIndex( item => {
                    return item.ipsn == self.domain.ipSelectRow.ipsn;
                });
                //self.navigateToTab();
                if (gridDoubleClick(e)) {
                    this.navigateToTab();
                }
            }
        };
        gridConfig.stateStoring = initGridStateStoring( this, this.gridContainer, this.ipListGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, this, this.gridContainer, this.ipListGenericName, this.gridConfigList, this.vari[0] );

            let mr = {
                "location": "after",
                "widget":   "dxButton",
                "options":  {
                    "hint":    self.vari[0].REFRESH,
                    "icon":    "refresh",
                    "onClick": () => {
                        self.refreshList();
                    }
                }
            };
            e.toolbarOptions.items.push(mr);

            // Add pivot grid button
            activatePivotGrid(e, self.vari[0], self.findFormLoaded, self.pivotGridContainer);
        };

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
                this.ipListService.getIpInspectionListing( params ).then( data => {
                    $log.info( 'IpInspectList Received: ', data );
                    if ( data.message ) {
                        // error message
                        self.warningMessage = self.getVariMessage(data.message);
                        angular.element( '#warningMess' ).modal( 'show' );
                    } else {
                        self.pivotGridConfig = {};
                        self.loadPivotGrid = false;
                        self.domain.ipInspectListGridData = data.records;
                        self.domain.ipMapSource = new DevExpress.data.DataSource( {
                            "store":    self.domain.ipInspectListGridData,
                            "paginate": false
                        } );
                        if ( self.domain.ipInspectListGridData.length > 0 ) {
                            self.domain.ipSelectRow = null;
                            self.domain.currentIpRecordIndex = 0;
                            self.firstLoad = true;
                        }
                        self.timeout(() => {
                            self.loadPivotGrid = true;
                            self.setPivotGridConfig();
                        }, 100);
                    }
                } );
            }
        } else if (this.domain.lastQuery) {
            this.loadIPListGrid(this.domain.lastQuery);
        }
    }

    loadIPListGrid(params, qsource) {
        if (!params) {
            params = {};
        }
        if (qsource == 'QF') {
            this.domain.qfQuery = angular.copy(params);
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
        var self = this;
        if (params.queryType && params.conditions) {
            this.ipListService.queryIpList(params).then(data => {
                $log.info("queryIpList result: ", data);
                if (data.message && data.messageType != "INFO") {
                    self.messageDialogBoxService.show(data.message, self.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.message) {
                        self.messageDialogBoxService.show(data.message, self.enums.MESSAGE_DIALOG_BOX.OK);
                    }
                    self.pivotGridConfig = {};
                    self.loadPivotGrid = false;
                    self.domain.ipInspectListGridData = data.records;
                    self.domain.ipMapSource = new DevExpress.data.DataSource({
                        "store":    self.domain.ipInspectListGridData,
                        "paginate": false
                    });
                    if (self.domain.ipInspectListGridData.length > 0) {
                        self.domain.ipSelectRow = null;
                        self.domain.currentIpRecordIndex = 0;
                        self.firstLoad = true;
                    }
                    self.timeout(() => {
                        self.loadPivotGrid = true;
                        self.setPivotGridConfig();
                    }, 100);
                }
            });
        } else {
            self.pivotGridConfig = {};
            self.loadPivotGrid = false;
            self.domain.ipInspectListGridData = [];
            self.domain.ipMapSource = new DevExpress.data.DataSource({
                "store":    self.domain.ipInspectListGridData,
                "paginate": false,
            });
            self.domain.ipSelectRow = null;
            self.domain.currentIpRecordIndex = 0;
            self.firstLoad = true;
            self.timeout(() => {
                self.loadPivotGrid = true;
                self.setPivotGridConfig();
            }, 100);
        }
    }

    changeSelectedRow () {
        let dataGrid = getGridInstance( this.gridContainer );
        dataGrid.selectRows( [ this.domain.ipSelectRow ], false );
        if (!this.objectIsEmpty(this.domain.currentIpGridResults)) {
            this.scrollToSelectedListRow(dataGrid, this.domain.currentIpGridResults.indexOf(this.domain.ipSelectRow));
        }
    }

    // www.devexpress.com/Support/Center/Question/Details/T501746/dxdatagrid-how-to-scroll-to-the-selected-row-on-another-page
    scrollToSelectedListRow(dataGrid, rowIndex) {
        if (rowIndex >= 0 && dataGrid) {
            let pgSize = dataGrid.pageSize();
            let pageIndex = Math.floor(rowIndex / pgSize);
            if (pageIndex !== dataGrid.pageIndex()) {
                dataGrid.pageIndex(pageIndex);
            }
        }
    }

    refreshList() {
        if (this.domain.lastQuery) {
            this.loadIPListGrid(this.domain.lastQuery);
        }
    }

    setPivotGridConfig() {
        let columns = this.buildAdditionalGridColumns();
        this.pivotGridConfig = updatePivotGridConfig(this.domain.ipInspectListGridData, this.pivotGridContainer, this, this.gridConfigList, this.pivotGridGenericName, columns);
        this.pivotGridConfig.stateStoring = initGridStateStoring(this, this.pivotGridContainer, this.pivotGridGenericName);
        this.pivotGridConfig.pivotgridcontainer = this.pivotGridContainer;
        this.pivotGridConfig.stategenericname = this.pivotGridGenericName;
    }

    buildAdditionalGridColumns() {
        let dataGrid = getGridInstance(this.gridContainer);
        let columns = this.ipListService.getIpInspectListColumns(this.vari[0]);

        let additionalColumns = this.getAdditionalGridColumns(dataGrid, this.domain.ipInspectListGridData, columns, [ 'IP_TRANSACT_SN' ]);
        additionalColumns = additionalColumns && additionalColumns.length > 0 ? additionalColumns : columns;
        return additionalColumns;
    }
}

export default IpInspectListController;
