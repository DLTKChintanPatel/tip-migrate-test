// LINT_TAG 4CD6660B7643FA003B37DF53FE0BD619F55BAC72E1C43A6B9139B41DE9E9811
'use strict';
import $log from 'hlog';
import AmTypeController from '../amType.controller'

class AmTypeActivationController extends AmTypeController {
	constructor(amTypeActivationService, dataService, $state, amTypeDomain, $stateParams, $q, $scope, $location, $timeout, amTypeService) {
        super("amTypeActivation", amTypeService, dataService, $state, amTypeDomain, $stateParams, $q, $scope, $timeout);this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.amTypeActivationService = amTypeActivationService;
        this.parentScope = $scope.$parent.$parent;
		this.amTypeService = amTypeService;
		this.amTypeRecord = this.domain.currentSelectedRecord;
		this.frequencyTypeList = ['D', 'W', 'M', 'Y']
	}
}


export default AmTypeActivationController;
