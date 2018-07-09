'use strict';
import masterDataController from '../masterData.controller';

class mdRoutingController extends masterDataController {
    constructor ( name, dataService, mdroutingdomain, mdroutingservice, $state, $stateParams, $q, $scope, $timeout ) {
        super( name, dataService, mdroutingdomain, mdroutingservice,$state, $q, $scope );
        this.domain = mdroutingdomain;
        this.Scope = $scope.vm;
        // this.$stateParams = $stateParams;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.mdRoutingService = mdroutingservice;
        this.vari = this.dataService.returnLanguage();

        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }

    }

}

export default mdRoutingController;
