// LINT_TAG F4CACE28540D82B50AD6A949B68D2B2C3A944E3D26ECDED391C77AF7BFB26A51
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
        if (!$state.previousState.name.includes("app.dmtaskplantemplate")) {
            this.domain.clear();
        }
    }

    queryTemplateName() {
        let params = {
            businessUnit: this.userData.businessUnit,
            rstatus: this.domain.active === true ? "A":"I",
            templateName: this.domain.queryData.templateName,
            templateDesc: this.domain.queryData.templateDesc,
            appliesToDM: this.domain.queryData.appliesToDM == false ? 'F' : (this.domain.queryData.appliesToDM == true ? 'T' : null)
        }
        this.dataService.getGTaskPlanTemplateUpperList(params)
            .then(data => {
                if (data.data.message) {
                    this.showWarningMessage(data.data.message);
                }
                else {
                    let modifiedData = data.data.gtaskPlanTemplateUpper.map(row => {
                        row.appliesToDM = row.appliesToDM == 'T' ? true : false;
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

    navigateToListTab(){
        this.$state.go('app.dmtaskplantemplate.dmtaskplantemplatelist'); 
    }

    clearTemplateName(){
        this.domain.queryData = {};
    }
}

export default dmTaskPlanTemplateQueryController;