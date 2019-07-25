// LINT_TAG DCA131BFDE8BEA2C2A76E5D0624F345AEE795D172271848BB46FC73B6707FB60
'use strict';
import $log from 'hlog';
import ComponentController from '../../../../components.controller';

class LoggedInUsersController extends ComponentController {
    constructor(name, dataService, loggedInUsersDomain, loggedInUsersService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super(name, dataService, $state, $q, $scope);

        this.dataService = dataService;
        this.loggedInUsersService = loggedInUsersService;
        this.scope = $scope;
        this.domain = loggedInUsersDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.timeout = $timeout;
        this.$state = $state;
        this.$stateParams = $stateParams;

        this.vari = this.dataService.returnLanguage();
        this.userData = this.dataService.getUser().getUserData();

        if (this.userData.menuAccessMap.ACfrmGMotd326.accessType == 'E') {
            this.domain.accessType = 'E';
        } else {
            this.domain.accessType = 'V';
        }

        $scope.$on( 'tip:logout', ( event ) => {
            $log.info( "auditident tip:logout", event );
            this.removeOrAddListeners( false );
            var doLogout = this.cleanup( "tip:logout" );
            if ( angular.isUndefined( doLogout ) ) {
                doLogout = true;
            }
            if ( doLogout ) {
                this.logout( true );
            } else {
                this.springlogout();
            }
        } );
    }

    // navigation
    allowPrev() {
        return ((this.domain.currentRecordIndex > 0) ? true : false);
    }

    allowNext() {
        if (this.domain.loggedInUsersListGridData) {
            return (this.domain.currentRecordIndex < (this.domain.loggedInUsersListGridData.length - 1));
        }
        return false;
    }

    //navigation
    previous() {
        if (this.domain.loggedInUsersListGridData && this.domain.loggedInUsersListGridData.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.changeRecord();
        }
    }

    next() {
        if (this.domain.loggedInUsersListGridData && this.domain.loggedInUsersListGridData.length > 1 && this.domain.currentRecordIndex < this.domain.loggedInUsersListGridData.length - 1) {
            this.domain.currentRecordIndex++;
            this.changeRecord();
        }
    }

    first() {
        if (this.domain.loggedInUsersListGridData && this.domain.loggedInUsersListGridData.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.changeRecord();
        }
    }

    last() {
        if (this.domain.loggedInUsersListGridData && this.domain.loggedInUsersListGridData.length > 1) {
            this.domain.currentRecordIndex = this.domain.loggedInUsersListGridData.length - 1;
            this.changeRecord();
        }
    }

    changeRecord() {
        this.domain.selectedRow = this.domain.loggedInUsersListGridData[this.domain.currentRecordIndex];
        this.domain.origRow = angular.copy(this.domain.selectedRow);
        this.scope.$broadcast('LOGGED_IN_USERS_CHANGED');
    }

    refresh() {
        this.scope.$broadcast('LOGGED_IN_USERS_REFRESH');
    }
}

export default LoggedInUsersController;