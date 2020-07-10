// LINT_TAG 97018EB07E5085C6D7DE3C2F78ECEB8835419901A14C0D62D1E7181A9EDF39F
'use strict';
import $log from 'hlog';
import moment from 'moment';
import LoginIdController from '../loginId.controller';
import { openSecurityGroupFindForm } from './../../../common/securityGroupFindForm/securityGroupFindForm.controller';
import { openDepartmentFindForm } from './../../../common/departmentFindForm/departmentFindForm.controller';
import { openCountryCodeFindForm } from './../../../common/countryCodeFindForm/countryCodeFindForm.controller';
import { openSupplierFindForm } from './../../../common/supplierFindForm/supplierFindForm.controller';
import { openProjectFindForm } from './../../../common/projectFindForm/projectFindForm.controller';
import { openCustomerFindForm } from './../../../common/customerFindForm/customerFindForm.controller';

class LoginIdQueryController extends LoginIdController {
    constructor(loginIdQueryService, dataService, $state, loginIdDomain, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService) {
        super('loginIdQuery', dataService, loginIdDomain, loginIdQueryService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        if (!this.$state.previousState.name.includes("app.accesscontrol.loginid")) {
            this.initializeVariables();
        }
        if ( this.userData.menuAccessMap.ACfrmLoginIdSetup318.accessType == "V" ) {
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
    }

    initializeVariables() {
        this.domain.clear();
        this.domain.loginIdQuery = {
            "activeRecords":       true,
            "accesToBusinessUnit": this.userData.businessUnit
        };
    }

    clear() {
        this.initializeVariables();
    }

    performQuery() {
        let lastLoggedInDateTo = angular.copy(this.domain.loginIdQuery.lastLoggedInDateTo);
        let lastLoggedInDateFrom = angular.copy(this.domain.loginIdQuery.lastLoggedInDateFrom);

        if (lastLoggedInDateFrom && !lastLoggedInDateTo) {
            lastLoggedInDateTo = lastLoggedInDateFrom;
        } else if (!lastLoggedInDateFrom && lastLoggedInDateTo) {
            lastLoggedInDateFrom = lastLoggedInDateTo;
        }

        lastLoggedInDateTo = lastLoggedInDateTo ? moment(new Date(lastLoggedInDateTo)).add(1, 'days').subtract(1, 'second').toDate() : null;

        let params = {
            "loginid":                  this.domain.loginIdQuery.loginid,
            "personnelId":              this.domain.loginIdQuery.personnelId,
            "loginidAlias":             this.domain.loginIdQuery.loginidAlias,
            "firstname":                this.domain.loginIdQuery.firstname,
            "lastname":                 this.domain.loginIdQuery.lastname,
            "inspStampId":              this.domain.loginIdQuery.inspStampId,
            "email":                    this.domain.loginIdQuery.email,
            "dfltBusinessUnit":         this.domain.loginIdQuery.dfltBusinessUnit,
            "lastLoggedInDateFrom":     lastLoggedInDateFrom,
            "lastLoggedInDateTo":       lastLoggedInDateTo,
            "failedLogins":             this.domain.loginIdQuery.failedLogins,
            "departmentNumber":         this.domain.loginIdQuery.departmentNumber,
            "supervisorId":             this.domain.loginIdQuery.supervisorId,
            "securityGroupId":          this.domain.loginIdQuery.securityGroupId,
            "countryCodeId":            this.domain.loginIdQuery.countryCodeId,
            "accesToBusinessUnit":      this.domain.loginIdQuery.accesToBusinessUnit,
            "supplier":                 this.domain.loginIdQuery.supplier,
            "siteCode":                 this.domain.loginIdQuery.siteCode,
            "restrictAccessToCustomer": this.domain.loginIdQuery.restrictAccessToCustomer,
            "project":                  this.domain.loginIdQuery.project,
            "rStatus":                  this.domain.loginIdQuery.activeRecords == true ? "A" : (this.domain.loginIdQuery.activeRecords == false ? "I" : this.domain.loginIdQuery.activeRecords)
        };

        let self = this;
        this.loginIdQueryService.getLoginIdQueryResult(params).then(data => {
            if (data.message) {
                let warningMessage = data.message;
                self.messageDialogBoxService.show(warningMessage, self.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (data.loginIdList) {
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
        });
    }

    dateChanged(dateField) {
        if (this.domain.loginIdQuery.lastLoggedInDateFrom && this.domain.loginIdQuery.lastLoggedInDateTo && this.domain.loginIdQuery.lastLoggedInDateFrom > this.domain.loginIdQuery.lastLoggedInDateTo) {
            this.domain.loginIdQuery[dateField] = null;
            let warningMessage = this.vari[0].FROMDATE_MUST_BE_LESS_THAN_OR_EQUAL_TO_TODATE ? this.vari[0].FROMDATE_MUST_BE_LESS_THAN_OR_EQUAL_TO_TODATE : "FROMDATE_MUST_BE_LESS_THAN_OR_EQUAL_TO_TODATE";
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    openSecurityGroupFindForm() {
        angular.element('#securityGroupQuery').modal('show');
        openSecurityGroupFindForm(this);
    }

    securityGroupFindFormGridClickOK(selectedRows) {
        if (selectedRows != null && selectedRows[0] != null) {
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
            this.domain.loginIdQuery.contract = selectedRows[0].contract;
            this.domain.loginIdQuery.priorityRating = selectedRows[0].priorityRating;
        }
        angular.element('#projectQuery').modal('hide');
    }
}

export default LoginIdQueryController;
