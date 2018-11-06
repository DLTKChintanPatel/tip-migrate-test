// LINT_TAG 70A9D09C07B04B74DC9B4E296CB2D6F6C31A82101721CBD5B41C4AC74F767D05
'use strict';
import $log from 'hlog';
import CaTypeController from '../caType.controller'
import { openProcessCodeFindForm } from '../../../../../common/processCodeFindForm/processCodeFindForm.controller';

class CodeUsageController extends CaTypeController {
    constructor(codeUsageService, dataService, $state, caTypeDomain, $stateParams, $q, $scope, $location, $timeout, caTypeService, messageDialogBoxService) {
        super("codeUsage", caTypeService, dataService, $state, caTypeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.codeUsageService = codeUsageService;
        this.parentScope = $scope.$parent.$parent;
        let self = this;
    }

    openProcessCodeFindForm() {
        angular.element('#processCodeQuery').modal('show');
        openProcessCodeFindForm(this);
    }

    processCodeFindFormGridClickOK(selectedRows) {
        angular.element('#processCodeQuery').modal('hide');
        if (selectedRows && selectedRows[0] && selectedRows[0].processCode) {
            this.domain.currentSelectedRecord.forceProcessDis = selectedRows[0].processCode;
            this.domain.currentSelectedRecord.forceProcessDiscription = selectedRows[0].processDesc;
            this.dataModified();
        }
    }
}

export default CodeUsageController;