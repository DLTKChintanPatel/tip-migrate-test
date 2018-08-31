// LINT_TAG 6D1BE7999EAB3AB7E4764D74DC0BE64168733371D43777F99748557393323755
'use strict';
import $log from 'hlog';
import IpInspectController from '../ipInspect.controller';
import GridController from '../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring } from '../../grid/grid.controller';
import { checkItemMasterControl } from '../../common/itemMasterControlForm/itemMasterControlForm.controller';

class IpInspectListController extends IpInspectController {
    constructor ( ipInspectListService, dataService, $state, ipinspectdomain, $stateParams, $q, $scope, $location, $timeout, shopfloorexecutiondomain ) {
        super( 'ipInspectList', dataService, ipinspectdomain, ipInspectListService, $state, $stateParams, $q, $scope, $timeout );

        this.$stateParams = $stateParams;
        $log.info( "IPInspect Constructor for[", name, "]" );

        this.domain = ipinspectdomain;
        this.$scope = $scope;

        this.domain.preventIPInspectionCreation = false;
        this.domain.preventIPInspectionCompletion = false;
        this.partHoldChecks = [ this.enums.ITEM_MASTER_HOLD.BEGINIPINSPECTION, this.enums.ITEM_MASTER_HOLD.COMPLETEIPINSPECTION ];

        if ( this.domain.isShopFloorIP ) {
            this.domain.externalDomain = shopfloorexecutiondomain;
            if ( this.domain.externalDomain ) {
                this.domain.externalDomain.tab = 'IP';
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
            this.domain.externalDomain = null;
            this.domain.locus = 'IP';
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
        var self = this;
        if ( this.vari ) {
            this.ipInspectListGridConfig = this.getListGridConfig( this.vari[0] );
            this.getGridData( this.vari[0] );
        } else {
            $scope.$on( 'LANGUAGE_READY', function () {
                self.vari = self.dataService.returnLanguage();
                self.ipInspectListGridConfig = self.getListGridConfig( self.vari[0] );
                self.getGridData( self.vari[0] );
            } );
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
    }

    activate () {
        super.activate();
    }

    cleanup ( eventType ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "messageHandler":
                super.cleanup();
                doLogout = false;
                break;
            case "stateChange":
                super.cleanup();
                let goingTo = super.getGoingToState();
                $log.info( "goingtostate=", goingTo );
                doLogout = false;
                break;
            case "tip:download":
                if ( this.standardAuditObjectiveAttachSettings.viewingDoc ) {
                    this.standardAuditObjectiveAttachSettings.viewingDoc = false;
                    doLogout = false;
                }
                break;
            case "unloadHandler":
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
        gridConfig.paginate = false;
        gridConfig.scrolling = {
            "mode": 'virtual'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady( e );
            var dataGrid = getGridInstance( this.gridContainer );

            let filter = dataGrid.getCombinedFilter();
            $log.info( 'filter', filter );
            let sortOptions = dataGrid.getDataSource().sort();

            var lastSelectedRow = this.domain.ipSelectRow;
            var keys = dataGrid.getSelectedRowKeys();
            if ( keys.length == 0 && lastSelectedRow == null ) {
                e.component.selectRowsByIndexes( 0 );
                if ( e.component.getSelectedRowsData( 0 )[0] ) {
                    e.component.selectRowsByIndexes( 0 );
                    //self.setHeaderInfo(e.component.getSelectedRowsData(0)[0], this.parentScope);
                    self.domain.ipSelectRow = e.component.getSelectedRowsData( 0 )[0];
                    self.domain.currentIpRecordIndex = 0;
                }
            } else if ( lastSelectedRow ) {
                e.component.selectRowsByIndexes( e.component.getRowIndexByKey( lastSelectedRow ) );
                //self.setHeaderInfo(lastSelectedRow, this.parentScope);
            }

            this.domain.ipMapSource.filter( filter ? filter : null );
            this.domain.ipMapSource.sort( sortOptions ? sortOptions : null );

            this.domain.currentIpGridResults = this.domain.ipMapSource.store()._array;

            if ( filter || sortOptions ) {
                this.domain.ipMapSource.load()
                    .done( function ( items ) {
                        $log.info( 'My filtered datasource', items );
                        self.domain.currentIpGridResults = items;
                        if ( !self.firstLoad ) {
                            self.domain.currentIpRecordIndex = 0;
                            self.domain.ipSelectRow = self.domain.currentIpGridResults[self.domain.currentIpRecordIndex];
                            self.changeSelectedRow();
                        } else {
                            self.firstLoad = false;
                        }
                    } );
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if ( e.key ) {
                self.domain.ipSelectRow = e.key;
                self.navigateToTab();
                this.$scope.$parent.vm.userSelectedIpRow();
            }
        };
        gridConfig.stateStoring = initGridStateStoring( this, this.gridContainer, this.ipListGenericName );
        gridConfig.onToolbarPreparing = ( e ) => getToolBarConfig( e, this, this.gridContainer, this.ipListGenericName, this.gridConfigList, this.vari[0] );

        return gridConfig;
    }

    getGridData ( lang ) {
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
                        if ( lang[data.message] ) {
                            self.warningMessage = lang[data.message];
                        } else {
                            self.warningMessage = data.message;
                        }
                        angular.element( '#warningMess' ).modal( 'show' );
                    } else {
                        self.domain.ipInspectListGridData = data.records;
                        self.domain.ipMapSource = new DevExpress.data.DataSource( {
                            "store":    self.domain.ipInspectListGridData,
                            "paginate": false
                        } );
                        if ( self.domain.ipInspectListGridData.length > 0 ) {
                            self.domain.ipSelectRow = null;
                            self.domain.currentIpRecordIndex = 0;
                        }
                    }
                } );
            }
        } else {
            //TODO standalone ?
        }
    }

    changeSelectedRow () {
        let dataGrid = getGridInstance( this.gridContainer );
        dataGrid.selectRows( [ this.domain.ipSelectRow ], false );
    }

    navigateToTab () {
        this.domain.setIsStateFromIpUIConfig( false );
        let ipType = null;
        if ( this.domain.ipSelectRow.typeCode ) {
            ipType = this.getIPType( this.domain.ipSelectRow.typeCode );
        }
        // navigate to either app.shopfloorexecution.sfeipinspect.sfeipinspectident or app.ipinspect.ipinspectident
        let base = this.domain.locus === 'SFE' ? 'app.shopfloorexecution.sfeipinspect.sfe' : 'app.ipinspect.';
        let dest;
        if ( ipType && ipType.dispIpNcBthHst ) {
            switch ( ipType.dispIpNcBthHst ) {
                case 'N':
                    dest = base + 'ipinspectident';
                    break;
                case 'I':
                case 'C':
                case 'B':
                    dest = base + 'ipinspectident';
                    break;
                default:
                    break;
            }
            this.$state.go( dest );
        }
    }
}

export default IpInspectListController;
