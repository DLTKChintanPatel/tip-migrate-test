// LINT_TAG 5CDAD072D3F5BD5507CE055B97FEF74CA971FC9095CFAA8BA2C91813289DF520
'use strict';
import $log from 'hlog';
import NonconformanceController from './nonconformance.controller';

//This controller is used by the correctiveAction directive.  It just passes the name to correctiveActionController
//Place any required functionality for correctiveAction state in correctiveActionController, not here.
class NonconformanceStateController extends NonconformanceController {
    constructor(dataService, nonconformancedomain, nonconformanceservice, $state, $stateParams, $q, $scope, $compile, $timeout, $location, messageDialogBoxService) {
        super('nonconformance', dataService, nonconformancedomain, nonconformanceservice, $state, $stateParams, $q, $scope, $compile, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.activate();
        if ( this.userData.moduleId == this.enums.MODULE_NAME.SFE ) {
            this.scope.$emit('SFE_SPLITTER_LOAD');
        }
    }
    activate() {
        super.activate();
    }
}

export default NonconformanceStateController;