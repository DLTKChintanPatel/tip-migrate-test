// LINT_TAG CD95D0DE481AFDAFAE1AEA1882A2FA84B692171F16260F3ED93E74701BD9B462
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