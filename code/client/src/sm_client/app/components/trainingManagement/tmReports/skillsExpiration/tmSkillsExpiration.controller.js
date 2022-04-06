// LINT_TAG 5E43597097C8A6476EB20953100C06136604AB8B04E22681B86C2103CDB04733
'use strict';

import TmReportsController from "../tmReports.controller";
import { openLoginIdFindForm } from "../../../common/loginIdFindForm/loginIdFindForm.controller";
import { openPersonnelIdFindForm } from "../../../common/personnelIdFindForm/personnelIdFindForm.controller";
import { openSkillLevelFindForm } from "../../../common/skillLevelFindForm/skillLevelFindForm.controller";
import { downloadFileFromServer } from '../../../common/downloadFile/downloadFile.controller';
import moment from 'moment';
class TmSkillsExpirationController extends TmReportsController {
    constructor(skillsExpirationService,  dataService, $state,  tmreportsdomain, $stateParams, $q, $scope, $timeout) {
        super('skillsExpiration', dataService, tmreportsdomain, skillsExpirationService, $state, $stateParams, $q, $scope, $timeout);
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = tmreportsdomain;
        this.timeout = $timeout;
        this.getTmPwadmin();
        this.initObject();
        this.vari = this.dataService.returnLanguage();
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
        this.timeout(() => {
            if (this.domain.tmPwadmin.personnelAccess == 0) {
                this.record.loginId = this.userData.loginId;
            } else if (this.domain.tmPwadmin.personnelAccess == 1) {
                this.record.departmentNumber = this.userData.deptResp;
            }
        }, 100);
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

    isValid(record) {
        if (moment(record.dateSkillExpiresFrom).isAfter(record.dateSkillExpiresTo)) {
            return false;
        }
        return true;
    }

    triggerReport() {
        if (this.record.dateSkillExpiresFrom && this.record.dateSkillExpiresTo && !this.isValid(this.record)) {
            this.warningMessage = this.vari[0].FROMDATE_MUST_BE_LESS_THAN_OR_EQUAL_TO_TODATE;
            angular.element('#warningSkillsExpirationReport').modal('show');
            return ;
        }
        let params = {
            ...this.record,
            'businessUnit': this.userData.businessUnit
        };
        downloadFileFromServer('PUT', 'tm/skillsExpiration', params);
    }
}

export default TmSkillsExpirationController;
