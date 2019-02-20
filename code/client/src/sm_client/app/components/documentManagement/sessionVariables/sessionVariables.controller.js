// LINT_TAG 815C4771B045B2CB55FBBAE6D8F8453638E6AF1B4F4259D6CA63DECCBEC119BE
'use strict';
import $log from 'hlog';
import documentManagementController from '../documentManagement.controller';
import { openDmTypeFindForm } from '../../common/dmTypeFindForm/dmTypeFindForm.controller.js';

class SessionVariablesController extends documentManagementController {
    constructor(sessionVariablesService, dataService, $state, documentManagementdomain, $stateParams, $q, $scope, $compile, $location, $timeout) {
        super('sessionVariables', dataService, documentManagementdomain, sessionVariablesService, $state, $stateParams, $q, $scope, $compile, $timeout, $location);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.sessionVariablesService = sessionVariablesService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        if (!this.vari) {
            this.initLanguage($timeout);
        }

        $scope.$on('tip:logout', (event) => {
            this.removeOrAddListeners(false);
            var doLogout = this.cleanup("tip:logout");
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });
    }
 
}

export default SessionVariablesController;