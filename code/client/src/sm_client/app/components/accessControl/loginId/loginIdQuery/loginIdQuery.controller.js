// LINT_TAG 3B732FABBA9C7E1547127956417969F3C283B0897A5B9FFF91CB50DFA6F7A10D
'use strict';
import $log from 'hlog';
import LoginIdController from '../loginId.controller';
import { openSecurityGroupFindForm } from './../../../common/securityGroupFindForm/securityGroupFindForm.controller';
import { openDepartmentFindForm } from './../../../common/departmentFindForm/departmentFindForm.controller';
import {openCountryCodeFindForm} from './../../../common/countryCodeFindForm/countryCodeFindForm.controller';
import {openSupplierFindForm} from './../../../common/supplierFindForm/supplierFindForm.controller';
import {openProjectFindForm} from './../../../common/projectFindForm/projectFindForm.controller';
import {openCustomerFindForm} from './../../../common/customerFindForm/customerFindForm.controller';

class LoginIdQueryController extends LoginIdController {
    constructor(loginIdQueryService, dataService, $state, loginIdDomain, $stateParams, $q, $scope, $location, $timeout) {
        super('loginIdQuery', dataService, loginIdDomain, loginIdQueryService, $state, $stateParams, $q, $scope, $timeout, $location);
        this.scope = $scope;
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        if(!this.$state.previousState.name.includes("app.accesscontrol.loginid")) {
            this.initializeVariables();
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
            opens: 'left',
            autoUpdateInput: false
        }, (start, end, label) => {
            this.domain.loginIdQuery.lastLoggedInDateFrom = start.toDate();
            this.domain.loginIdQuery.lastLoggedInDateTo = end.toDate();
        });

        // TODO: Shawon - 10/11/2018 - Need to identify how to remove this code
        angular.element("#login-id-query-last-logged-in").on('apply.daterangepicker', function(ev, picker) {
            $(this).val(picker.startDate.format('MM/DD/YYYY') + ' - ' + picker.endDate.format('MM/DD/YYYY'));
        });
    }

    initializeVariables() {
        this.domain.clear();
        this.domain.loginIdQuery = {
            activeRecords: true,
            accesToBusinessUnit: this.userData.businessUnit
        };
    }

    clear() {
        this.initializeVariables();

        // TODO: Shawon - 10/11/2018 - Need to identify how to remove this code
        angular.element("#login-id-query-last-logged-in").on('apply.daterangepicker', function(ev, picker) {
            $(this).val('');
        });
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
            lastLoggedInDateTo: this.domain.loginIdQuery.lastLoggedInDateTo,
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

                self.domain.showingInactiveRecords = !self.domain.loginIdQuery.activeRecords;
                self.domain.currentSelectedLoginIdRecord = {};
                self.domain.currentSelectedLoginIdDetail = {};
                self.clearPreserveRecords.call(self);
                self.domain.currentRecordIndex = 0;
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

    openDepartmentFindForm() {
        angular.element('#departmentQuery').modal('show');
        openDepartmentFindForm(this);
    }

    departmentFindFormGridClickOK(selectedRows) {
        if (selectedRows != null && selectedRows[0] != null) {
            this.domain.loginIdQuery.departmentNumber = selectedRows[0].deptNumber;
        }
        angular.element('#departmentQuery').modal('hide');
    }

    openCountryCodeFindForm() {
        angular.element('#countryCodeQuery').modal('show');
        openCountryCodeFindForm(this);
    }

    countryCodeFindFormGridClickOK(selectedRows) {
        if (selectedRows != null && selectedRows[0] != null) {
            this.domain.loginIdQuery.countryCodeId = selectedRows[0].countryCode;
        }
        angular.element('#countryCodeQuery').modal('hide');
    }

    openCustomerFindForm() {
        angular.element('#customerQuery').modal('show');
        openCustomerFindForm(this);
    }

    customerFindFormGridClickOK(selectedRows) {
        if (selectedRows != null && selectedRows[0] != null) {
            this.domain.loginIdQuery.restrictAccessToCustomer = selectedRows[0].customer;
        }
        angular.element('#customerQuery').modal('hide');
    }

    validateSupplierAndGetSiteCodes() {
        // Do nothing for now
    }

    openSupplierFindForm() {
        angular.element('#supplierQuery').modal('show');
        openSupplierFindForm(this);
    }

    supplierFindFormGridClickOK(selectedRow) {
        if (selectedRow != null) {
            this.domain.loginIdQuery.supplier = selectedRow.supplierNumber;
        }
        angular.element('#supplierQuery').modal('hide');
    }

    openProjectFindForm() {
        angular.element('#projectQuery').modal('show');
        openProjectFindForm(this);
    }

    projectFindFormGridClickOK(selectedRows) {
        if (selectedRows != null && selectedRows[0] != null) {
            this.domain.loginIdQuery.project = selectedRows[0].project;
        }
        angular.element('#projectQuery').modal('hide');
    }

}

export default LoginIdQueryController;
