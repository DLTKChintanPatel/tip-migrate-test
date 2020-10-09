// LINT_TAG 512E10188A1E94CC506D4B197E41E0C95CADFEB955B22DDE366EDE18750CB26B
'use strict';

import TmReportsController from "../tmReports.controller";
import { openLoginIdFindForm } from "../../../common/loginIdFindForm/loginIdFindForm.controller";
import { openPersonnelIdFindForm } from "../../../common/personnelIdFindForm/personnelIdFindForm.controller";
import { openSkillLevelFindForm } from "../../../common/skillLevelFindForm/skillLevelFindForm.controller";

class TmSkillsExpirationController extends TmReportsController {
    constructor(skillsExpirationService,  dataService, $state,  tmreportsdomain, $stateParams, $q, $scope, $timeout) {
        super('skillsExpiration', dataService, tmreportsdomain, skillsExpirationService, $state, $stateParams, $q, $scope, $timeout);
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = tmreportsdomain;
        this.initObject();
        this.getTmPwadmin();
        let self = this;
        $scope.$on('tip:logout', () => {
            self.removeOrAddListeners(false);
            var doLogout = self.cleanup("tip:logout");
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                self.logout(true);
            } else {
                self.springlogout();
            }
        });
    }

    initObject() {
        let dateSkillExpiresFrom = new Date();
        let dateSkillExpiresTo = new Date();
        dateSkillExpiresTo.setDate(dateSkillExpiresFrom.getDate() + 90);
        this.record = {
            "dateSkillExpiresFrom": dateSkillExpiresFrom,
            "dateSkillExpiresTo":   dateSkillExpiresTo,
            "groupBy":              "loginId"
        };
    }

    openLoginIdFindForm() {
        angular.element('#loginIdQuery').modal('show');
        openLoginIdFindForm(this);
    }

    loginIdFindFormGridClickOK(selectedRows) {
        angular.element('#loginIdQuery').modal('hide');
        if (selectedRows && selectedRows[0] && selectedRows[0].loginId) {
            this.record.loginId = selectedRows[0].loginId;
        }
    }

    openPersonnelIdFindFormModal() {
        this.isSupervisorFindForm = false;
        angular.element("#personnelIdQuery").modal("show");
        openPersonnelIdFindForm(this, false, true);
    }

    personnelIdFindFormGridClickOK(selectedRowData) {
        if (selectedRowData) {
            if (this.isSupervisorFindForm) {
                this.record.supervisor  = selectedRowData.personnelId;
            } else {
                this.record.personnelId = selectedRowData.personnelId;
            }
        }
    }

    openSupervisorFindForm() {
        this.isSupervisorFindForm = true;
        angular.element("#personnelIdQuery").modal("show");
        openPersonnelIdFindForm(this, false, true);
    }

    openSkillFindForm() {
        angular.element('#skillLevelQuery').modal('show');
        openSkillLevelFindForm(this, "TM");
    }

    skillLevelFindFormGridClickOK(row) {
        angular.element('#skillLevelQuery').modal('hide');
        this.record.skillLevel = row.skillLevel;
    }

    triggerReport() {
        let params = {
            ...this.record,
            'businessUnit': this.userData.businessUnit
        };
        this.dataService.getSkillsExpirationReport(params)
            .then(result => {
                if ( result.data.message ) {
                    this.warningMessage = result.data.message;
                    angular.element('#warningSkillsExpirationReport').modal('show');
                } else {
                    if (result.data.byteLength === 0) {
                        this.warningMessage = this.vari[0].NOT_RESULT_EXIST_FOR_VALUE_SPECIFIED;
                        angular.element('#warningSkillsExpirationReport').modal('show');
                    } else {
                        this.downloadReport(result);
                    }
                }
            });
    }
}

export default TmSkillsExpirationController;
