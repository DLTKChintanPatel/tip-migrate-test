// LINT_TAG 51DD6A570E557F9ACD1BA2157C5751BEBB988985A93BBC59D84B9F45AEFF6D63
'use strict';
import $log from 'hlog';
import ChTypeController from '../chType.controller'

class ChIntegrationController extends ChTypeController {
    constructor(chIntegrationService, dataService, $state, chTypeDomain, $stateParams, $q, $scope, $location, $timeout, chTypeService, messageDialogBoxService) {
        super("chIntegration", chTypeService, dataService, $state, chTypeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.chIntegrationService = chIntegrationService;
        this.parentScope = $scope.$parent.$parent;
        let self = this;
        //TODO: Need to change this by server side data
        this.ncTypeOptions = ['', 'CR', 'DS', 'LS', 'L1', 'L3', 'TS', 'UI'];
    }
}

export default ChIntegrationController;