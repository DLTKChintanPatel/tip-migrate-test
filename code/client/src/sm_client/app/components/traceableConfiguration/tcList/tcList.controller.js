'use strict';
import $log from 'hlog';
import TraceableConfigurationController from '../traceableConfiguration.controller';
import GridController from '../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring } from '../../grid/grid.controller';

class TcListController extends TraceableConfigurationController {
    constructor ( tcListService, dataService, $state, traceableconfigurationdomain, $stateParams, $q, $scope, $location, $timeout, shopfloorexecutiondomain ) {
        super( 'tcList', dataService, traceableconfigurationdomain, tcListService, $state, $stateParams, $q, $scope, $timeout, $location );
        this.scope = $scope;
        this.location = $location;
        this.fromState = $stateParams.fromState;
        this.domain.clear();
        // this.tcdomain = traceableconfigurationdomain;
        this.tcListService = tcListService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.tcListGridContainer = this.enums.TC_LIST_GRID_CONTAINER;
        this.tcListConfigGenericName = this.enums.TC_LIST_GRID_GENERIC_NAME;
        var self = this;

        if($stateParams && $stateParams.accessType){
            this.domain.accessType = $stateParams.accessType
        }

        //user to navigate between Traceable Configuration records using the navigation function
        $scope.$on('OPERATION_CHANGED',function(event,arg){
            $log.info("getTcList OPERATION_CHANGED");
            self.getTcList();
        });

        this.traceableConfigList = [];

        $scope.$on( 'tip:logout', () => {
            $log.info( "tcList tip:logout" );
            self.removeOrAddListeners( false );
            var doLogout = self.cleanup( "tip:logout" );
            if ( angular.isUndefined( doLogout ) ) {
                doLogout = true;
            }
            if ( doLogout ) {
                self.logout( true );
            } else {
                self.springlogout();
            }
        } );

        if ( this.vari ) {
            this.tcListGridConfig = this.getListGridConfig( this.vari );
        } else {
            $scope.$on( 'LANGUAGE_READY', function () {
                self.vari = self.dataService.returnLanguage();
                self.tcListGridConfig = self.getListGridConfig( self.vari );
            } );
        }

        if ( this.domain.isShopFloorTc ) {
            this.domain.externalDomain = shopfloorexecutiondomain;
            if ( this.domain.externalDomain ) {
                this.domain.externalDomain.tab = 'TC';
            }
        } else {
            this.domain.externalDomain = null;
        }

        this.tcListGridConfig = this.getListGridConfig( self.vari );
        this.getTcList();
        this.activate();
        this.getSnSetup();
        this.getSnPwadmin();
    }

    getListGridConfig ( vari ) {
        let self = this;
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.tcListService.getTcListGridColumns( vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            superOnContentReady( e );
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if ( e.key ) {
                this.domain.partNumberList = [];
                this.domain.partList = [];
                self.domain.tcSelectedRow = e.key;
                this.domain.currentRecordIndex = this.traceableConfigList.indexOf(self.domain.tcSelectedRow);
                this.domain.partNumberList.push( e.key.ulPartNumber );
                this.domain.partList.push({ partNo: e.key.ulPartNumber, ulsn: e.key.ulsn });
                this.navigateDetailsPage();
            }
        };
        gridConfig.stateStoring = initGridStateStoring( this, this.tcListGridContainer, this.tcListConfigGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, this, this.tcListGridContainer, this.tcListConfigGenericName, this.gridConfigList, this.vari[0] );
        };
        return gridConfig;
    }

    getTcList () {
        if ( this.domain.externalDomain && this.domain.externalDomain.selectedWorkOrderData ) {
            let params = {
                "workOrder":    this.domain.externalDomain.selectedWorkOrderData.workOrder,
                "businessUnit": this.userData.businessUnit
            };
            this.tcListService.getTraceableConfigList( params )
                .then( data => {
                    let message = data.message;
                    if ( message ) {
                        this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                        angular.element( '#warningMessageTcList' ).modal( 'show' );
                    } else {
                        this.traceableConfigList = data.tcList;
                        this.domain.tcList = this.traceableConfigList
                    }
                } );
        } else {
            // standalone TC
            let params = {
                "workOrder":    "N/A",
                "businessUnit": "ORA"
            };
            this.tcListService.getTraceableConfigList( params )
                .then( data => {
                    let message = data.message;
                    if ( message ) {
                        this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                        angular.element( '#warningMessageTcList' ).modal( 'show' );
                    } else {
                        this.traceableConfigList = data.tcList ? data.tcList : [];
                        this.domain.tcList = this.traceableConfigList 
                        if(this.traceableConfigList && this.traceableConfigList.length == 1 ){
                            this.domain.partNumberList = [];
                            this.domain.partList = [];
                            this.domain.tcSelectedRow = this.traceableConfigList[0];
                            this.domain.currentRecordIndex = this.traceableConfigList.indexOf(this.domain.tcSelectedRow);
                            this.domain.partNumberList.push( this.domain.tcSelectedRow.ulPartNumber );
                            this.domain.partList.push({ partNo: this.domain.tcSelectedRow.ulPartNumber, ulsn: this.domain.tcSelectedRow.ulsn });
                            this.navigateDetailsPage();
                        }
                    }
                } );
        }
    }

    navigateDetailsPage(){
        if(this.domain.isShopFloorTc ){
            this.$state.go( 'app.shopfloorexecution.sfetraceableconfiguration.sfetcdetail' );
        }
        else{
            this.$state.go( 'app.traceableconfiguration.tcdetail' );
        }
    }
}

export default TcListController;
