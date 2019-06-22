// LINT_TAG 56882C7545BCC99A57D45A72C44FD5FA216145D37A94345ED6B50878593E7B02
'use strict';
import $log from 'hlog';
import IpMaintenanceController from './ipMaintenance.controller';

class IpMaintenanceStateController extends IpMaintenanceController {
    constructor ( dataService, ipmaintenancedomain, ipmaintenanceservice, $state, $stateParams, $q, $scope, $timeout ) {
        super( 'ipmaintenance', dataService, ipmaintenancedomain, ipmaintenanceservice, $state, $stateParams, $q, $scope, $timeout );
        this.scope = $scope;
        this.activate();
    }
    activate () {
        $log.info( "IpMaintenanceStateController activate" );
        super.activate();
    }
}

export default IpMaintenanceStateController;