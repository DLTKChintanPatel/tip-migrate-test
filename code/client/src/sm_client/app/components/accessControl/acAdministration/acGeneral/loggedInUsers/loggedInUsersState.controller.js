// LINT_TAG 6DEEC54BF15F9B56C2D15888B1B52CFCE9ECF5FCC1FE3D91A1D9B0F7A07001F6
'use strict';
import $log from 'hlog';
import LoggedInUsersController from './loggedInUsers.controller';

class LoggedInUsersStateController extends LoggedInUsersController {
    constructor ( dataService, loggedInUsersDomain, loggedInUsersService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService ) {
        super( 'loggedInUsers', dataService, loggedInUsersDomain, loggedInUsersService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService );
        this.scope = $scope;
        this.activate();
    }
    activate () {
        $log.info( "LoggedInUserController activate" );
        super.activate();
    }
}

export default LoggedInUsersStateController;