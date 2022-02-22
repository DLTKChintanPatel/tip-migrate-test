// LINT_TAG 27EC3F53FA7EFDD8C92CBC869A1EE11E94B6F7D1A06A5A6E93CDF4A4E777067E
'use strict';

import MDCategoryCodeController from './../mdCategoryCode.controller';

class MDCategoryCodeQueryController extends MDCategoryCodeController {
    constructor(mdCategoryCodeQueryService, dataService, $state, mdCategoryCodeDomain, $stateParams, $q, $scope, $timeout, mdCategoryCodeService, messageDialogBoxService) {
        super('mdCategoryCodeQuery', dataService, mdCategoryCodeDomain, mdCategoryCodeService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.mdCategoryCodeQueryService = mdCategoryCodeQueryService;
        this.initializeVariables();

        $scope.$on('tip:logout', (event) => {
            this.removeOrAddListeners(false);
            var doLogout = this.cleanup("tip:logout");
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });

        let self = this;
        $scope.$on('LANGUAGE_READY', function (event, arg) {
            self.vari = self.dataService.returnLanguage();
        });
    }

    initializeVariables() {
        this.domain.deleteDisable = true;
        this.domain.createNewDisable = true;
        this.domain.saveDataDisable = true;
        this.setAppliesToCheckBox();
    }

    performQuery() {
        let params = {
            "category":     this.domain.queryData.category,
            "categoryDesc": this.domain.queryData.categoryDesc,
            "businessUnit": this.userData.businessUnit,
            "RStatus":      this.domain.active ? "A" : "I",
            "queryLbu":     this.domain.queryData.usingChildren
        };

        this.convertBooleanQueryDataToString(params, this.domain.booleanFields);
        this.mdCategoryCodeQueryService.getGCategoryList(params).then(data =>{
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.mdCategoryCodeGridData = data.gCategoryList ? data.gCategoryList : [];
                this.domain.firstLoad = true;
                this.domain.currentSelectedRecord = null;
                this.$state.go("app.codemaintenance.mdcategorycode.mdcategorycodelist");
            }
        });
    }

    convertBooleanQueryDataToString(params, booleanFields) {
        booleanFields.forEach(dataField => {
            params[dataField] = this.domain.queryData[dataField] != null ?  (this.domain.queryData[dataField] ? 'T' : 'F') : null;
        });
    }

    clear() {
        this.domain.active = true;
        this.domain.clearQueryData();
        this.setAppliesToCheckBox();
    }

    setAppliesToCheckBox() {
        switch (this.domain.module) {
            case "CA":
                this.domain.queryData.appliesToCa = true;
                break;
            case "APQ":
                this.domain.queryData.appliesToApq = true;
                break;
            case "CM":
                this.domain.queryData.appliesToCm = true;
                break;
            case "SFE":
                this.domain.queryData.appliesToSfe = true;
                break;
        }
    }
}

export default MDCategoryCodeQueryController;
