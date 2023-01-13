// LINT_TAG 959EFC5355B031F4C821C10344944662F8F8D883ACFF03D293F57D6EA7BB4362
'use strict';
import $log from 'hlog';
import caTaskPlanTemplateController from '../caTaskPlanTemplate.controller';

class caTaskPlanTemplateQueryController extends caTaskPlanTemplateController {
    constructor(caTaskPlanTemplateQueryService, dataService, $state, cataskplantemplatedomain, $stateParams, $q, $scope, $timeout) {
        super('caTaskPlanTemplateQuery', dataService, cataskplantemplatedomain, caTaskPlanTemplateQueryService, $state, $stateParams, $q, $scope, $timeout);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = cataskplantemplatedomain;
        this.caTaskPlanTemplateQueryService = caTaskPlanTemplateQueryService;
        this.userData = this.dataService.getUser().getUserData();
        this.queryData = [];
        this.domain.lastQueried = {};
        var self = this;
        $scope.$on( 'tip:logout', () => {
            $log.info("caTaskPlanTemplateQuery tip:logout");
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
            self.DeleteCaCodeUpperData = true;
        });
    }

    queryTemplateName() {
        this.domain.lastQueried.templateName = this.queryData.templateName ? this.queryData.templateName.toUpperCase() : "";
        this.domain.lastQueried.templateDesc = this.queryData.templateDesc ? this.queryData.templateDesc : "";
        let params = {
            "businessUnit": this.userData.businessUnit,
            "templateName": this.queryData.templateName ? this.queryData.templateName.toUpperCase() : "",
            "templateDesc": this.queryData.templateDesc ? this.queryData.templateDesc : "",
            "queryLbu":     this.domain.usingChildren
        };
        this.dataService.getCaTemplateNameList(params)
            .then(data => {
                $log.info('TemplateNameList: ', data);
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element('#generalTemplateNameWarningModal').modal('show');
                } else {
                    this.domain.templateNameList = data.data.templateNameList;
                    this.domain.selectedTemplateName = null;
                    this.domain.taskPlanTemplateNameData = [];
                    this.navigateToListTab();
                }
            });
    }

    navigateToListTab() {
        this.$state.go('app.cataskplantemplate.cataskplantemplatelist');
    }

    clearTemplateName() {
        this.queryData = [];
        this.domain.usingChildren = false;
    }

    modelClickYes() {
        if (this.DeleteCaCodeUpperData) {
            this.deleteTaskPlanUpperData();
        }
    }

    deleteTaskPlanUpper() {
        this.warningMessage = this.vari[0].DELETE_RECORD_WITH_RELATIONS_CONFIRM;
        angular.element('#yesNoCaCodeWarningModal').modal('show');
        this.DeleteCaCodeUpperData = true;
    }

    deleteTaskPlanUpperData() {
        let params = {
            "caTaskPlanTemplateUppPk": this.domain.selectedTemplateName.caTaskPlanTemplateUppPk,
            "templateUlsn":            this.domain.selectedTemplateName.templateUlsn
        };
        this.dataService.deleteCaTaskPlanUpperData(params).then(data => {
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
        this.DeleteCaCodeUpperData = false;
    }
}

export default caTaskPlanTemplateQueryController;
