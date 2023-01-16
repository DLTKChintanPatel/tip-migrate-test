// LINT_TAG F4C70CDBD18E158CA7A643BE5B294E1CDF4DBF6FD83643FD16C950AE4CD02315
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
            "queryLbu":     this.domain.usingChildren
        };
        this.dataService.getTemplateNameList(params)
            .then(data => {
                $log.info('TemplateNameList: ', data);
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element('#generalTemplateNameWarningModal').modal('show');
                } else {
                    this.domain.originalGridData = data.data.templateNameList;
                    this.domain.selectedTemplateName = null;
                    this.domain.templateNameList = null;
                    this.navigateToListTab();
                }
            });
    }

    navigateToListTab() {
        this.$state.go('app.nctaskplantemplate.nctaskplantemplatelist');
    }

    clearTemplateName() {
        this.queryData = [];
        this.domain.usingChildren = false;
    }

    modelClickYes() {
        if (this.DeleteTaskCodeUpperData) {
            this.deleteTaskPlanUpperData();
        }
    }

    deleteTaskPlanUpper() {
        this.warningMessage = this.vari[0].DELETE_RECORD_WITH_RELATIONS_CONFIRM;
        angular.element('#yesNoTaskCodeWarningModal').modal('show');
        this.DeleteTaskCodeUpperData = true;
    }

    deleteTaskPlanUpperData() {
        let params = {
            "ncTaskPlanTemplateUppPk": this.domain.selectedTemplateName.ncTaskPlanTemplateUppPk,
            "templateUlsn":            this.domain.selectedTemplateName.templateUlsn
        };
        this.dataService.deleteTaskPlanUpperData(params).then(data => {
            this.removeFromGrid();
            if (this.domain.templateNameList.length > 0) {
                this.setRecord(this.domain.templateNameList[this.domain.selectedTemplateNameIndex]);
            }
            this.domain.disabledNavigationBar = false;
        });
        this.DeleteTaskCodeUpperData = false;
    }
}

export default ncTaskPlanTemplateQueryController;