// LINT_TAG 2DCA5C319662717F74D518D413B0A57CAD16E807BC58F3ABA92E56DF6675AE60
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