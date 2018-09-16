// LINT_TAG 1F763A82D4D7374F440ED7E130394B03BE331AF73991B381AF56E8A191973793
'use strict';
import $log from 'hlog';
import LoginIdController from '../loginId.controller';

class LoginIdQueryController extends LoginIdController {
    constructor(loginIdQueryService, dataService, $state, loginIdDomain, $stateParams, $q, $scope, $location, $timeout) {
        super('loginIdQuery', dataService, loginIdDomain, loginIdQueryService, $state, $stateParams, $q, $scope, $timeout, $location);
        this.scope = $scope;
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        if(!this.$state.previousState.name.includes("app.accesscontrol.loginid")) {
            this.domain.clear();
        }
        this.loginIdQueryService = loginIdQueryService;
        this.parentScope = $scope.$parent.$parent;
        let self = this;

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
    }

    initializeVariables() {
        this.domain.loginIdQuery = {
            activeRecords: true
        };
    }

    clear() {
        this.initializeVariables();
    }

    performQuery() {
        let params = {
            loginid: this.domain.loginIdQuery.loginid,
            personnelId: this.domain.loginIdQuery.personnelId,
            loginidAlias: this.domain.loginIdQuery.loginidAlias,
            firstname: this.domain.loginIdQuery.firstname,
            lastname: this.domain.loginIdQuery.lastname,
            inspStampId: this.domain.loginIdQuery.inspStampId,
            email: this.domain.loginIdQuery.email,
            dfltBusinessUnit: this.domain.loginIdQuery.dfltBusinessUnit,
            lastLoggedInDate: this.domain.loginIdQuery.lastLoggedInDate,
            failedLogins: this.domain.loginIdQuery.failedLogins,
            departmentNumber: this.domain.loginIdQuery.departmentNumber,
            supervisorId: this.domain.loginIdQuery.supervisorId,
            securityGroupId: this.domain.loginIdQuery.securityGroupId,
            countryCodeId: this.domain.loginIdQuery.countryCodeId,
            accesToBusinessUnit: this.domain.loginIdQuery.accesToBusinessUnit,
            supplier: this.domain.loginIdQuery.supplier,
            site: this.domain.loginIdQuery.site,
            restrictAccessToCustomer: this.domain.loginIdQuery.restrictAccessToCustomer,
            project: this.domain.loginIdQuery.project,
            rStatus: this.domain.loginIdQuery.activeRecords == true ? "A" : (this.domain.loginIdQuery.activeRecords == false ? "I" : this.domain.loginIdQuery.activeRecords)
        };

        let self = this;
        this.loginIdQueryService.getLoginIdQueryResult(params).then(data => {
            if(data.message) {
                self.warningMessage = data.message;
                angular.element("#loginIdQueryWarningModal").modal("show");
            } else {
                if(data.loginIdList) {
                    self.domain.loginIdGridData = data.loginIdList;
                } else {
                    self.domain.loginIdGridData = [];
                }
                self.$state.go("app.accesscontrol.loginid.loginidlist");
            }

        })
    }

}

export default LoginIdQueryController;
