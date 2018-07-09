'use strict';
import mdRoutingController from '../mdRouting.controller';

class mdRoutingListController extends mdRoutingController {
    constructor ( name, dataService, mdroutingdomain, mdroutingListservice, $state, $stateParams, $q, $scope, $timeout ) {
        super( name, dataService, mdroutingdomain, mdroutingListservice,$state, $q, $scope );
        this.domain = mdroutingdomain;
        this.Scope = $scope.vm;
        // this.$stateParams = $stateParams;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.mdRoutingListService = mdroutingListservice;
        this.vari = this.dataService.returnLanguage();

        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }

    }

}

export default mdRoutingListController;