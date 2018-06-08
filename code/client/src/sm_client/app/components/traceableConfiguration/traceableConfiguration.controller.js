'use strict';
import ComponentController from '../components.controller';

class TraceableConfigurationController extends ComponentController {
    constructor ( name, dataService, traceableconfigurationdomain, traceableconfigurationservice, $state, $stateParams, $q, $scope, $timeout ) {
        super( name, dataService, $state, $q, $scope );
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

        this.domain.isShopFloorTc = ( $state.current.name.includes( 'shopfloorexecution' ) );
    }
}

export default TraceableConfigurationController;
