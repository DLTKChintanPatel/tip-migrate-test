// LINT_TAG 1D99461FA0B3E36DAAA99BACE9B9BEFA796E7C9DAA4F41274CF63BF99A9C0FBF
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

        this.queryArg = {
            queryType: 'SN_TC',
            accessName: '',
            useDefault: true,
            loadFunction: this.getTcList,
            autoLoad: true,
            ctx: this
        };

        if (this.domain.externalDomain) {
            if (this.domain.tcList) {
                this.traceableConfigList = this.domain.tcList;
            } else {
                this.getTcList();
            }
        } else if (this.domain.tcList) {
            this.queryArg.autoload = false;
            this.traceableConfigList = this.domain.tcList;
        } else if (this.domain.lastQuery) {
            this.queryArg.autoload = false;
            this.getTcList(this.domain.lastQuery);
        }

        $scope.$on('SEND_QB_PREP', function (event, arg) {
            $log.info("Broadcast for prep_querybuilder");
            $scope.$broadcast("PREP_QUERYBUILDER", self.queryArg);
        });

        this.tcListGridConfig = this.getListGridConfig( self.vari );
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

    getTcList(params) {
        if (this.domain.externalDomain) {
            if (this.domain.externalDomain.selectedWorkOrderData) {
                let wparams = {
                    "workOrder": this.domain.externalDomain.selectedWorkOrderData.workOrder,
                    "businessUnit": this.userData.businessUnit
                };
                this.tcListService.getTraceableConfigList(wparams).then(data => {
                    let message = data.message;
                    if (message) {
                        this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                        angular.element('#warningMessageTcList').modal('show');
                    } else {
                        this.traceableConfigList = data.tcList;
                        this.domain.tcList = this.traceableConfigList
                    }
                });
            }
        } else {
            this.domain.lastQuery = params;
            if (params) {
                this.tcListService.queryTraceableList(params).then(data => {
                    let message = data.message;
                    if (message) {
                        this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                        angular.element('#warningMessageTcList').modal('show');
                    } else {
                        this.traceableConfigList = data.tcList;
                        this.domain.tcList = this.traceableConfigList
                    }
                });
            }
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
