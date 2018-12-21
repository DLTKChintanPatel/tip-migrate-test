// LINT_TAG 11C58325F8727BD6EFBC08512A6FE3D1F7810340E0983DDC6FE454DCDFFD555E
'use strict';
import $log from 'hlog';
import dmTaskPlanTemplateController from '../dmTaskPlanTemplate.controller';

class dmTaskPlanTemplateQueryController extends dmTaskPlanTemplateController {
    constructor(dmTaskPlanTemplateQueryService, dataService, $state, dmtaskplantemplatedomain, $stateParams, $q, $scope, $timeout) {
        super('dmTaskPlanTemplateQuery', dataService, dmtaskplantemplatedomain, dmTaskPlanTemplateQueryService, $state, $stateParams, $q, $scope, $timeout);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = dmtaskplantemplatedomain;
        this.dmTaskPlanTemplateQueryService = dmTaskPlanTemplateQueryService;
        this.userData = this.dataService.getUser().getUserData();
        this.queryData = [];
        this.domain.lastQueried = {};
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

        $scope.$on('DELETE_NEW_TEMPLATE', function (event, arg) {
            self.deleteTaskPlanUpper();
            self.DeleteTaskCodeUpperData = true;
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
        this.$state.go('app.dmtaskplantemplate.dmtaskplantemplatelist'); 
    }

    clearTemplateName(){
        this.queryData = [];
    }

    modelClickYes() {
        if (this.DeleteTaskCodeUpperData) {
            this.deleteTaskPlanUpperData();
        }
    }

    deleteTaskPlanUpper() {
        this.warningMessage = this.vari[0].DELETE_REC_YES_NO;
        angular.element('#yesNoTaskCodeWarningModal').modal('show');
        this.DeleteTaskCodeUpperData = true;
    }

    deleteTaskPlanUpperData() {
        let params = {
            "dmTaskPlanTemplateUppPk": this.domain.selectedTemplateName.dmTaskPlanTemplateUppPk,
            "templateUlsn": this.domain.selectedTemplateName.templateUlsn
        };
        this.dataService.deleteTaskPlanUpperData(params).then(data => {
            for (let i = 0; i < this.domain.templateNameList.length; i++) {
                if (this.selectedTemplateName.templateName === this.domain.templateNameList[i].templateName) {
                    this.domain.templateNameList.splice(i, 1);
                    if (i === 0) {
                        this.domain.selectedTemplateNameIndex = 0;
                    } else {
                        this.domain.selectedTemplateNameIndex = i - 1;
                    }
                    if (this.domain.templateNameList.length > 0) {
                        this.domain.selectedTemplateName = this.domain.templateNameList[this.domain.selectedTemplateNameIndex];
                    }
                    this.domain.disabledNavigationBar = false;
                    break;
                }
            }
        });
        this.DeleteTaskCodeUpperData = false;
    }
}

export default dmTaskPlanTemplateQueryController;