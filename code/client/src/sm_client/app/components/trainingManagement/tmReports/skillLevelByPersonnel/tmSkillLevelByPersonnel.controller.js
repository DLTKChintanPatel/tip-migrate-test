// LINT_TAG 2503090C91950B6C8EE898CC1DFCF6968E2D90F897FF12CB6185A553E56F4E6C
'use strict';

import TmReportsController from "../tmReports.controller";
import { openSkillLevelFindForm } from "../../../common/skillLevelFindForm/skillLevelFindForm.controller";
import { openLoginIdFindForm } from "../../../common/loginIdFindForm/loginIdFindForm.controller";
import { openPersonnelIdFindForm } from "../../../common/personnelIdFindForm/personnelIdFindForm.controller";
import { downloadFileFromServer } from '../../../common/downloadFile/downloadFile.controller';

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
        openPersonnelIdFindForm(this, false, false);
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
        openPersonnelIdFindForm(this, false, false);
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
        downloadFileFromServer('PUT', 'tm/skillLevelByPersonnel', params);
    }
}

export default TmSkillLevelByPersonnelController;
