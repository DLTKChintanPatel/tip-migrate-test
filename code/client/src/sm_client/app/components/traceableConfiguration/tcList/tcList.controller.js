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
        this.tcListService = tcListService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.tcListGridContainer = this.enums.TC_LIST_GRID_CONTAINER;
        this.tcListConfigGenericName = this.enums.TC_LIST_GRID_GENERIC_NAME;
        var self = this;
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
            //    $log.info("this.vari", this.vari );
                this.caListGridConfig = this.getListGridConfig( this.vari );
        } else {
            $scope.$on( 'LANGUAGE_READY', function () {
                self.vari = self.dataService.returnLanguage();
                self.caListGridConfig = self.getListGridConfig( self.vari );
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

        this.tcListGridConfig = this.getListGridConfig(self.vari);
        this.getTcList();
        this.activate();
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
            // let defer = this.getCA( e.data );
            // defer.then( data => {
            //     $log.info( 'Received Selected Row Data: ', data );
            //     if ( data.message && data.messageType === 'ERROR' ) {
            //         this.$state.go( 'error', { "data": data.message } );
            //     } else {
            //         if ( data ) {
            //             this.domain.currentCaRecordIndex = this.domain.currentGridResults.indexOf( e.data );
            //             this.domain.setSelectedListRow( this.domain.currentGridResults[this.domain.currentCaRecordIndex] );
            //             super.updateDomainData( data, this.parentScope );
            //             // this.domain.setDomainData( data );
            //             this.navigateToIdentificationTab( data.caResults );
            //         }
            //     }
            // } );
        };
        gridConfig.stateStoring = initGridStateStoring( this, this.tcListGridContainer, this.tcListConfigGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, this, this.tcListGridContainer, this.tcListConfigGenericName, this.gridConfigList, this.vari[0] );
        };
        return gridConfig;
    }

    getTcList () {
        if(this.domain.externalDomain && this.domain.externalDomain.selectedWorkOrderData){
            let params = {
                "workOrder"     : this.domain.externalDomain.selectedWorkOrderData.workOrder,
                "businessUnit"  : this.userData.businessUnit
            };
            this.tcListService.getTraceableConfigList( params )
                .then( data => {
                    let message = data.message;
                    if ( message ) {
                        this.warningMessage = this.vari[0][message]? this.vari[0][message] : message;
                        angular.element( '#warningMessCaIdent' ).modal( 'show' );
                    } else {
                        this.traceableConfigList = data.tcList;
                    }
                } );
        }else{
            //TODO standalone TC
        }
    }
}

export default TcListController;
