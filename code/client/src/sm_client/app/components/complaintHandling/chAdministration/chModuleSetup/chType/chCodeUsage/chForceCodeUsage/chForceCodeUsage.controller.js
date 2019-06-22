// LINT_TAG B52B7CFFF7DD06FBAF3553A0CC9022C3E29FBCD6A1BE9D0A12F22414D8DAE364
'use strict';
import $log from 'hlog';
import ChTypeController from '../../chType.controller'

class ChForceCodeUsageController extends ChTypeController {
    constructor(chForceCodeUsageService, dataService, $state, chTypeDomain, $stateParams, $q, $scope, $location, $timeout, chTypeService, messageDialogBoxService) {
        super("chForceCodeUsage", chTypeService, dataService, $state, chTypeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.chForceCodeUsageService = chForceCodeUsageService;
        this.parentScope = $scope.$parent.$parent;
        let self = this;
    }
}

export default ChForceCodeUsageController;