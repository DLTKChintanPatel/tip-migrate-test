// LINT_TAG 8A65D81F5DFD887F0F205C31B0F27164DC02633EE6CAFA40533F8631F21BAC0F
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
            "appliesToCa":  this.domain.queryData.appliesToCa != null ? (this.domain.queryData.appliesToCa ? "T" : "F") : null,
            "appliesToApq": this.domain.queryData.appliesToApq != null ? (this.domain.queryData.appliesToApq ? "T" : "F") : null,
        };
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
        }
    }
}

export default MDCategoryCodeQueryController;
