// LINT_TAG D05F4784EAA0B0B4E3234852C81576FED12086166FBB52FD3AD17591B747C7D5
'use strict';
import $log from 'hlog';
import ComponentController from '../components.controller';
import { showFirstPane } from '../splitter/splitter';

class TraceableConfigurationController extends ComponentController {
    constructor ( name, dataService, traceableconfigurationdomain, traceableconfigurationservice, $state, $stateParams, $q, $scope, $timeout ) {
        super( name, dataService, $state, $q, $scope, traceableconfigurationdomain );
        this.domain = traceableconfigurationdomain;
        this.Scope = $scope.vm;
        // this.$stateParams = $stateParams;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.traceableConfigurationService = traceableconfigurationservice;
        this.vari = this.dataService.returnLanguage();

        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }

        if ($state.current.name.includes("app.shopfloorexecution.sfetraceableconfiguration.sfetclist")) {
            showFirstPane("ShopFloorSplitter");
        }

        this.domain.isShopFloorTc = ( $state.current.name.includes( 'shopfloorexecution' ) );
    }

    getSnSetup () {
        if ( this.domain.isShopFloorTc && this.domain.externalDomain && this.domain.externalDomain.snSetup ) {
            this.domain.snSetup = this.domain.externalDomain.snSetup;
        }
        if ( !this.domain.snSetup ) {
            let self = this;
            return this.dataService.getSnSetup().then( data => {
                $log.info( 'getSnSetup: ', data );
                let message = data.data.message;
                if ( message ) {
                    self.warningMessage = self.vari[0][message] ? self.vari[0][message] : message;
                    angular.element( '#warningMessageTc' ).modal( 'show' );
                } else {
                    self.domain.snSetup = data.data.snSetup;
                    if ( this.domain.externalDomain ) {
                        this.domain.externalDomain.setSnSetup( data.data.snSetup );
                    }
                }
            } );
        }
    }

    getSnPwadmin () {
        if ( this.domain.isShopFloorTc && this.domain.externalDomain && this.domain.externalDomain.snPwadmin ) {
            this.domain.snPwadmin = this.domain.externalDomain.snPwadmin;
        }
        if ( !this.domain.snPwadmin ) {
            let params = {
                "businessUnit": this.userData.businessUnit
            };
            return this.dataService.getSnPwAdmin( params ).then( data => {
                $log.info( 'getSnPwAdmin: ', data );
                let message = data.data.message;
                if ( message ) {
                    self.warningMessage = self.vari[0][message] ? self.vari[0][message] : message;
                    angular.element( '#warningMessageTc' ).modal( 'show' );
                } else {
                    this.domain.snPwadmin = data.data.snPwadmin;
                    if ( this.domain.externalDomain ) {
                        this.domain.externalDomain.snPwadmin = data.data.snPwadmin;
                    }
                }
            } );
        }
    }
}

export default TraceableConfigurationController;
