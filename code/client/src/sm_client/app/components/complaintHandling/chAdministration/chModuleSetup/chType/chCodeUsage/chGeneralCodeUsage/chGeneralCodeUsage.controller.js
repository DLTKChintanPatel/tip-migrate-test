// LINT_TAG 151913F95189E92F595912D062CF9EFDDBE59E26582882AC1ED79EA25EEA67D4
'use strict';
import $log from 'hlog';
import ChTypeController from '../../chType.controller'

class ChGeneralCodeUsageController extends ChTypeController {
    constructor(chGeneralCodeUsageService, dataService, $state, chTypeDomain, $stateParams, $q, $scope, $location, $timeout, chTypeService, messageDialogBoxService) {
        super("chGeneralCodeUsage", chTypeService, dataService, $state, chTypeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.chGeneralCodeUsageService = chGeneralCodeUsageService;
        this.parentScope = $scope.$parent.$parent;
        let self = this;
    }
}

export default ChGeneralCodeUsageController;