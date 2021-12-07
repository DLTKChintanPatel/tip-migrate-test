// LINT_TAG 28D70A33036923BA2BB842E850271D34D79B0E367B983A13F50A24DE281C3FE2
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
        this.booleanFields = [
            "appliesToDM",
            "appliesToAPQ",
            "appliesToCM"
        ];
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
            ...this.prepareBooleanFieldsForQuery(this.domain.queryData),
            "queryLbu":     this.domain.usingChildren
        };
        this.dataService.getGTaskPlanTemplateUpperList(params)
            .then(data => {
                if (data.data.message) {
                    this.showWarningMessage(data.data.message);
                } else {
                    let modifiedData = data.data.gtaskPlanTemplateUpper.map(row => {
                        row = {
                            ...row,
                            ...this.prepareBooleanFieldsForUI(row),
                        };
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

    prepareBooleanFieldsForQuery(data) {
        let convertedFields = {};
        this.booleanFields.forEach(field => {
            convertedFields[field] =  data[field] == false ? 'F' : (data[field] == true ? 'T' : null);
        });
        return convertedFields;
    }

    prepareBooleanFieldsForUI(data) {
        let convertedFields = {};
        this.booleanFields.forEach(field => {
            convertedFields[field] =  data[field] == 'T' ? true : false;
        });
        return convertedFields;
    }

    navigateToListTab() {
        this.$state.go('app.dmtaskplantemplate.dmtaskplantemplatelist');
    }

    clearTemplateName() {
        this.domain.queryData = {};
        this.domain.active = true;
        this.domain.usingChildren = false;
        this.setDefaultFieldValues();
    }
}

export default dmTaskPlanTemplateQueryController;