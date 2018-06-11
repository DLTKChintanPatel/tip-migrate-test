'use strict';
import $log from 'hlog';
import TraceableConfigurationController from '../traceableConfiguration.controller';
import GridController from '../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring } from '../../grid/grid.controller';

class TcDetailController extends TraceableConfigurationController {
    constructor ( tcDetailService, dataService, $state, traceableconfigurationdomain, $stateParams, $q, $scope, $location, $timeout , shopfloorexecutiondomain ) {
        super( 'tcDetail', dataService, traceableconfigurationdomain, tcDetailService, $state, $stateParams, $q, $scope, $timeout, $location );
        this.scope = $scope;
        this.location = $location;
        this.fromState = $stateParams.fromState;
        this.domain.clear();
        this.tcDetailService = tcDetailService;
        this.parentScope = $scope.$parent.$parent.vm;
        var self = this;
        this.tcLowerLevelGridContainer = this.enums.TC_LOWER_LEVEL_GRID_CONTAINER;
        this.tcLowerLevelConfigGenericName = this.enums.TC_LOWER_LEVEL_GRID_GENERIC_NAME;
        var self = this;
        this.tcLowerLevelList = [];

        $scope.$on( 'tip:logout', () => {
            $log.info( "tcDetail tip:logout" );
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
            this.tcLowerLevelGridConfig = this.getLowerLevelGridConfig( this.vari );
        } else {
            $scope.$on( 'LANGUAGE_READY', function () {
                self.vari = self.dataService.returnLanguage();
                self.tcLowerLevelGridConfig = self.getLowerLevelGridConfig( self.vari );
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

        this.tcLowerLevelGridConfig = this.getLowerLevelGridConfig(self.vari);
        this.getTcLowerLevelList();
        this.activate();
    }

    getLowerLevelGridConfig ( vari ) {
        let self = this;
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.tcDetailService.getLowerLevelGridColumns( vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            superOnContentReady( e );
        };
        gridConfig.stateStoring = initGridStateStoring( this, this.tcLowerLevelGridContainer, this.tcLowerLevelGridContainer );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, this, this.tcLowerLevelGridContainer, this.tcLowerLevelGridContainer, this.gridConfigList, this.vari[0] );
        };
        return gridConfig;
    }

    getTcLowerLevelList() {
        if(this.domain.tcSelectedRow){
            let params = {
                "ulsn"     : this.domain.tcSelectedRow.ulsn,
                "businessUnit"  : this.userData.businessUnit
            };
            this.tcDetailService.getTraceableConfig( params )
                .then( data => {
                    let message = data.message;
                    if ( message ) {
                        this.warningMessage = this.vari[0][message]? this.vari[0][message] : message;
                        angular.element( '#warningMessageTcDetail' ).modal( 'show' );
                    } else {
                        this.tcLowerLevelList = data.lowerConfigurationList;
                    }
                } );
        }
    }
}

export default TcDetailController;
