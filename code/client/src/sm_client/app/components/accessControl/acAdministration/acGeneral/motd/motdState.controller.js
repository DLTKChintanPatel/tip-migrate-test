// LINT_TAG 6DEEC54BF15F9B56C2D15888B1B52CFCE9ECF5FCC1FE3D91A1D9B0F7A07001F6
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