// LINT_TAG 5D77EEEDACE00682869188BEDC81CFE565E45669AE4F883E578472759EB7CBC7
'use strict';
import $log from 'hlog';
import ChTypeController from '../chType.controller'

class ChCodeUsageController extends ChTypeController {
    constructor(chCodeUsageService, dataService, $state, chTypeDomain, $stateParams, $q, $scope, $location, $timeout, chTypeService, messageDialogBoxService) {
        super("chCodeUsage", chTypeService, dataService, $state, chTypeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.chCodeUsageService = chCodeUsageService;
        this.parentScope = $scope.$parent.$parent;
        let self = this;
    }
}

export default ChCodeUsageController;