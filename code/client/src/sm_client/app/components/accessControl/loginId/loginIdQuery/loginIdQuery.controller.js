// LINT_TAG 9FB2017D0BE64CF9422692920EEF64BE01EDBF7DC191A6C92FEA7E3918BAA65D
'use strict';
import $log from 'hlog';
import LoginIdController from '../loginId.controller';

class LoginIdQueryController extends LoginIdController {
    constructor(loginIdQueryService, dataService, $state, loginIdDomain, $stateParams, $q, $scope, $location, $timeout) {
        super('loginIdQuery', dataService, loginIdDomain, loginIdQueryService, $state, $stateParams, $q, $scope, $timeout, $location);
        this.scope = $scope;
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.domain.clear();
        this.loginIdQueryService = loginIdQueryService;
        this.parentScope = $scope.$parent.$parent;
        var self = this;

        $scope.$on( 'tip:logout', () => {
            $log.info("loginIdQuery tip:logout");
            self.removeOrAddListeners(false);
            var doLogout = self.cleanup("tip:logout");
            if ( angular.isUndefined(doLogout) ) {
                doLogout = true;
            }
            if (doLogout) {
                self.logout(true);
            } else {
                self.springlogout();
            }
        });
        this.initializeVariables();

    }

    initializeVariables() {
        this.loginIdQuery = {
            activeRecords: true
        };
    }

    clear() {
        this.initializeVariables();
    }

    performQuery() {
        let params = {
            loginId: this.loginIdQuery.loginId,
            firstName: this.loginIdQuery.firstName,
            lastName: this.loginIdQuery.lastName,
            departmentNumber: this.loginIdQuery.departmentNumber,
            inspectionStamp: this.loginIdQuery.inspectionStamp
        };

        this.loginIdQueryService.getLoginIdQueryResult(params).then(data => {
            if(data.message) {
                this.warningMessage = data.message;
                angular.element("#loginIdQueryWarningModal").modal("show");
            } else {

            }
        })
    }

}

export default LoginIdQueryController;
