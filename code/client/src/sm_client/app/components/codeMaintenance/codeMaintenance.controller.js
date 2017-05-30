'use strict';
import $log from 'hlog';
import ComponentController from '../components.controller';

class CodeMaintenanceController extends ComponentController {
    constructor(name, dataService, codemaintenancedomain, $state, $stateParams, $q, $scope) {
        super(name, dataService, $state, $q, $scope);

        $log.info('Code maintenance Constructor for[', name, ']');

	}
}

export default CodeMaintenanceController;