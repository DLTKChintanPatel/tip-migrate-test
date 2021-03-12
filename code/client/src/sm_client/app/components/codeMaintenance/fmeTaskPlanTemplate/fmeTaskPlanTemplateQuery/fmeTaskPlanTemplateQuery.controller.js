// LINT_TAG 9D34E5A04F3CBD88A550FCDC0F8223FB70000FC419D455B9F3940DB2FAE0943
'use strict';
import $log from 'hlog';
import fmeTaskPlanTemplateController from '../fmeTaskPlanTemplate.controller';

class fmeTaskPlanTemplateQueryController extends fmeTaskPlanTemplateController {
    constructor(fmeTaskPlanTemplateQueryService, fmeTaskPlanTemplateService, dataService, $state, fmeTaskPlanTemplateDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('fmeTaskPlanTemplateQuery', fmeTaskPlanTemplateService, dataService, $state, fmeTaskPlanTemplateDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.dataService = dataService;
        this.scope = $scope;
        this.fmeTaskPlanTemplateQueryService = fmeTaskPlanTemplateQueryService;
        this.userData = this.dataService.getUser().getUserData();
        var self = this;
        $scope.$on( 'tip:logout', () => {
            $log.info("fmeTaskPlanTemplateQuery tip:logout");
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

    queryTemplateName() {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "rstatus":      this.domain.active === true ? "A" : "I",
            "templateName": this.domain.queryData.templateName,
            "templateDesc": this.domain.queryData.templateDesc,
            "appliesToFME": this.domain.queryData.appliesToFME == false ? 'F' : (this.domain.queryData.appliesToFME == true ? 'T' : null)
        };
        this.dataService.getFmeTaskPlanTemplateUpperList(params)
            .then(data => {
                if (data.data.message) {
                    this.showWarningMessage(data.data.message);
                } else {
                    let modifiedData = data.data.fmeTaskPlanTemplateUpper.map(row => {
                        row.appliesToFME = row.appliesToFME == 'T' ? true : false;
                        return row;
                    });
                    this.domain.originalGridData = modifiedData;
                    this.domain.originalRelationData = {};
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = null;
                    this.navigateToListTab();
                }
            });
    }

    navigateToListTab() {
        this.$state.go('app.fmetaskplantemplate.fmetaskplantemplatelist');
    }

    clearTemplateName() {
        this.domain.queryData = {};
        this.domain.active = true;
        this.setDefaultFieldValues();
    }
}

export default fmeTaskPlanTemplateQueryController;