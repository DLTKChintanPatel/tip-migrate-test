// LINT_TAG D6CA774AD7C2DF99151655D6099D215AAD599A08E162947B3672AA08B73D85A7
'use strict';
import $log from 'hlog';
import MotdController from './motd.controller';

class MotdStateController extends MotdController {
    constructor ( dataService, motdDomain, motdService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService ) {
        super( 'motd', dataService, motdDomain, motdService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService );
        this.scope = $scope;
        this.activate();
    }
    activate () {
        $log.info( "MotdStateController activate" );
        super.activate();
    }
}

export default MotdStateController;