// LINT_TAG E9E40225920B39F2302AD7FF83FBC049953B1321188501EE4852BF0CF67D5ED6
'use strict';
import $log from 'hlog';
import ncTaskPlanTemplateController from '../ncTaskPlanTemplate.controller';

class ncTaskPlanTemplateQueryController extends ncTaskPlanTemplateController {
    constructor(ncTaskPlanTemplateQueryService, dataService, $state, nctaskplantemplatedomain, $stateParams, $q, $scope, $timeout) {
        super('ncTaskPlanTemplateQuery', dataService, nctaskplantemplatedomain, ncTaskPlanTemplateQueryService, $state, $stateParams, $q, $scope, $timeout);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = nctaskplantemplatedomain;
        this.ncTaskPlanTemplateQueryService = ncTaskPlanTemplateQueryService;
        this.userData = this.dataService.getUser().getUserData();
        this.queryData = [];
        this.domain.lastQueried = {};
        var self = this;
        $scope.$on( 'tip:logout', () => {
            $log.info("ncTaskPlanTemplateQuery tip:logout");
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
        this.domain.lastQueried.templateName = this.queryData.templateName ? this.queryData.templateName.toUpperCase() : "";
        this.domain.lastQueried.templateDesc = this.queryData.templateDesc ? this.queryData.templateDesc : "";
        let params = {
            businessUnit: this.userData.businessUnit,
            templateName: this.queryData.templateName ? this.queryData.templateName.toUpperCase() : "",
            templateDesc: this.queryData.templateDesc ? this.queryData.templateDesc : "",
        }
        this.dataService.getTemplateNameList(params)
            .then(data => {
                $log.info('TemplateNameList: ', data);
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element('#generalTemplateNameWarningModal').modal('show');
                }
                else {
                    this.domain.templateNameList = data.data.templateNameList;
                    this.domain.selectedTemplateName = null;
                    this.navigateToListTab();
                }
            });
    }

    navigateToListTab(){
        this.$state.go('app.nctaskplantemplate.nctaskplantemplatelist'); 
    }

    clearTemplateName(){
        this.queryData = [];
    }

}

export default ncTaskPlanTemplateQueryController;