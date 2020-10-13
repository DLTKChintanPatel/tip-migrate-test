// LINT_TAG A819CB2B93B435EB801F429888B96D07F4EC94F123029779614A4F94E76A7D3F
'use strict';
import $log from 'hlog';
import dmTaskPlanTemplateController from '../dmTaskPlanTemplate.controller';

class dmTaskPlanTemplateQueryController extends dmTaskPlanTemplateController {
    constructor(dmTaskPlanTemplateQueryService, dmTaskPlanTemplateService, dataService, $state, dmTaskPlanTemplateDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('dmTaskPlanTemplateQuery', dmTaskPlanTemplateService, dataService, $state, dmTaskPlanTemplateDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.dataService = dataService;
        this.scope = $scope;
        this.dmTaskPlanTemplateQueryService = dmTaskPlanTemplateQueryService;
        this.userData = this.dataService.getUser().getUserData();
        var self = this;
        $scope.$on( 'tip:logout', () => {
            $log.info("dmTaskPlanTemplateQuery tip:logout");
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
            "appliesToDM":  this.domain.queryData.appliesToDM == false ? 'F' : (this.domain.queryData.appliesToDM == true ? 'T' : null),
            "appliesToAPQ": this.domain.queryData.appliesToAPQ == false ? 'F' : (this.domain.queryData.appliesToAPQ == true ? 'T' : null)
        };
        this.dataService.getGTaskPlanTemplateUpperList(params)
            .then(data => {
                if (data.data.message) {
                    this.showWarningMessage(data.data.message);
                } else {
                    let modifiedData = data.data.gtaskPlanTemplateUpper.map(row => {
                        row.appliesToDM = row.appliesToDM == 'T' ? true : false;
                        row.appliesToAPQ = row.appliesToAPQ == 'T' ? true : false;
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
        this.$state.go('app.dmtaskplantemplate.dmtaskplantemplatelist');
    }

    clearTemplateName() {
        this.domain.queryData = {};
        this.setDefaultFieldValues();
    }
}

export default dmTaskPlanTemplateQueryController;