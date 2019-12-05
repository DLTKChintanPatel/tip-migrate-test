// LINT_TAG 6BF29B8DF77985C946D6E131E58EE59E54AC6D3B3EDA5DC9A239E3FBFAB87694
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

        $scope.$on('DELETE_NEW_TEMPLATE', function (event, arg) {
            self.deleteTaskPlanUpper();
            self.DeleteTaskCodeUpperData = true;
        });
    }

    queryTemplateName() {
        this.domain.lastQueried.templateName = this.queryData.templateName ? this.queryData.templateName.toUpperCase() : "";
        this.domain.lastQueried.templateDesc = this.queryData.templateDesc ? this.queryData.templateDesc : "";
        let params = {
            "businessUnit": this.userData.businessUnit,
            "templateName": this.queryData.templateName ? this.queryData.templateName.toUpperCase() : "",
            "templateDesc": this.queryData.templateDesc ? this.queryData.templateDesc : "",
        };
        this.dataService.getTemplateNameList(params)
            .then(data => {
                $log.info('TemplateNameList: ', data);
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element('#generalTemplateNameWarningModal').modal('show');
                } else {
                    this.domain.templateNameList = data.data.templateNameList;
                    this.domain.selectedTemplateName = null;
                    this.navigateToListTab();
                }
            });
    }

    navigateToListTab() {
        this.$state.go('app.nctaskplantemplate.nctaskplantemplatelist');
    }

    clearTemplateName() {
        this.queryData = [];
    }

    modelClickYes() {
        if (this.DeleteTaskCodeUpperData) {
            this.deleteTaskPlanUpperData();
        }
    }

    deleteTaskPlanUpper() {
        this.warningMessage = this.vari[0].ARE_YOU_SURE_YOU_WANT_TO_DELETE_THIS_RECORD;
        angular.element('#yesNoTaskCodeWarningModal').modal('show');
        this.DeleteTaskCodeUpperData = true;
    }

    deleteTaskPlanUpperData() {
        let params = {
            "ncTaskPlanTemplateUppPk": this.domain.selectedTemplateName.ncTaskPlanTemplateUppPk,
            "templateUlsn":            this.domain.selectedTemplateName.templateUlsn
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

export default ncTaskPlanTemplateQueryController;