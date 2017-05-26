'use strict';
import $log from 'hlog';
import ComponentController from '../components.controller';

class CodeMaintenanceController extends ComponentController {
    constructor(name, dataService, $state, $q, $scope) {
        super(name, dataService, $state, $q, $scope);

        $log.info('NonConformanceController Constructor for[', name, ']');

	}
}

export default CodeMaintenanceController;