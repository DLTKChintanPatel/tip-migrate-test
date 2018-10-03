// LINT_TAG 4485917C77A32AC6887913E2FA5ED5374D00E21262A08113252CB7B3B1341542
'use strict';
import $log from 'hlog';
import LoginIdController from '../loginId.controller';
import { openSecurityGroupFindForm } from './../../../common/securityGroupFindForm/securityGroupFindForm.controller'

class LoginIdQueryController extends LoginIdController {
    constructor(loginIdQueryService, dataService, $state, loginIdDomain, $stateParams, $q, $scope, $location, $timeout) {
        super('loginIdQuery', dataService, loginIdDomain, loginIdQueryService, $state, $stateParams, $q, $scope, $timeout, $location);
        this.scope = $scope;
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        if(!this.$state.previousState.name.includes("app.accesscontrol.loginid")) {
            this.domain.clear();
        }
        if ( this.userData.menuAccessMap.ACfrmLoginIdSetup318.accessType == "V" ){
            this.domain.isScreenReadOnly = true;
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

        angular.element("#login-id-query-last-logged-in").daterangepicker({
            opens: 'left'
        }, (start, end, label) => {
            this.domain.loginIdQuery.lastLoggedInDateFrom = start.toDate();
            this.domain.loginIdQuery.lastLoggedInDateTo = end.toDate();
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
            lastLoggedInDateFrom: this.domain.loginIdQuery.lastLoggedInDateFrom,
            lastLoggedInDate: this.domain.loginIdQuery.lastLoggedInDateTo,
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

    openSecurityGroupFindForm() {
        angular.element('#securityGroupQuery').modal('show');
        openSecurityGroupFindForm(this);
    }

    securityGroupFindFormGridClickOK(selectedRows) {
        if(selectedRows != null && selectedRows[0] != null) {
            this.domain.loginIdQuery.securityGroupId = selectedRows[0].securityGroup;
        }
        angular.element('#securityGroupQuery').modal('hide');
    }
}

export default LoginIdQueryController;
