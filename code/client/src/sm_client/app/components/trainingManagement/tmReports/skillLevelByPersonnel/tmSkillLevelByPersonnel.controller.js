// LINT_TAG 7A5A3E694F97C86C8BAE44128B87C3A4DC5A828EC40EF223CAF315047F7037B0
'use strict';

import TmReportsController from "../tmReports.controller";
import { openSkillLevelFindForm } from "../../../common/skillLevelFindForm/skillLevelFindForm.controller";
import { openLoginIdFindForm } from "../../../common/loginIdFindForm/loginIdFindForm.controller";
import { openPersonnelIdFindForm } from "../../../common/personnelIdFindForm/personnelIdFindForm.controller";

class TmSkillLevelByPersonnelController extends TmReportsController {
    constructor(tmSkillLevelByPersonnelService,  dataService, $state,  tmreportsdomain, $stateParams, $q, $scope, $timeout) {
        super('skillLevelByPersonnel', dataService, tmreportsdomain, tmSkillLevelByPersonnelService, $state, $stateParams, $q, $scope, $timeout);
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = tmreportsdomain;
        this.record = {};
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
        this.dataService.getSkillLevelByPersonnelReport(params)
            .then(result => {
                if (result.data.byteLength === 0) {
                    this.warningMessage = this.vari[0].NOT_RESULT_EXIST_FOR_VALUE_SPECIFIED;
                    angular.element('#warningSkillLevelByPersonnel').modal('show');
                } else {
                    this.downloadReport(result);
                }
            });
    }
}

export default TmSkillLevelByPersonnelController;
