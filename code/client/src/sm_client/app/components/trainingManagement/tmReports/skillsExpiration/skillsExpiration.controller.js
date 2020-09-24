// LINT_TAG 247BF6988DE96D0719D0D6CB85A8E909B96A436D5B1A2411750547712156548D
'use strict';

import TmReportsController from "../tmReports.controller";
import { openLoginIdFindForm } from "../../../common/loginIdFindForm/loginIdFindForm.controller";
import { openPersonnelIdFindForm } from "../../../common/personnelIdFindForm/personnelIdFindForm.controller";

class SkillsExpirationController extends TmReportsController {
    constructor(skillsExpirationService,  dataService, $state,  tmreportsdomain, $stateParams, $q, $scope, $timeout) {
        super('skillsExpiration', dataService, tmreportsdomain, skillsExpirationService, $state, $stateParams, $q, $scope, $timeout);
        this.dataService = dataService;
        this.scope = $scope;
        this.initObject();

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
        angular.element("#personnelIdQuery").modal("show");
        openPersonnelIdFindForm(this, false, true);
    }

    personnelIdFindFormGridClickOK(selectedRowData) {
        if (selectedRowData) {
            this.record.personnelId = selectedRowData.personnelId;
        }
    }

    triggerReport() {
        let params = {
            ...this.record,
            'businessUnit': this.userData.businessUnit
        };
        this.dataService.getSkillsExpirationReport(params)
            .then(result => {
                var contentDispositionHeader = result.headers('Content-Disposition');
                var fileName = contentDispositionHeader.split(';')[1].trim().split('=')[1].slice(1, -1);
                var file = new Blob([ result.data ], { "type": 'octet/stream' });
                let dllink = document.createElement('a');
                dllink.href = window.URL.createObjectURL(file);
                dllink.setAttribute("download", fileName);
                document.body.appendChild(dllink);
                dllink.click();
                document.body.removeChild(dllink);
            });
    }
}

export default SkillsExpirationController;
