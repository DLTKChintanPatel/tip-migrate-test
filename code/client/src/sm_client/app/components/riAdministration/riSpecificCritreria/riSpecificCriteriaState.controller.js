// LINT_TAG D3CA58FEEB27D9CFA2DA87869809EF400D473C2461278F1C36BC0D6D10FA8E8F
'use strict';
import $log from 'hlog';
import RiSpecificCriteriaController from './riSpecificCriteria.controller';

//This controller is used by the riSpecificCriteria directive.  It just passes the name to riSpecificCriteriaController
//Place any required functionality for riSpecificCriteria state in documentViewerController, not here.
class RiSpecificCriteriaStateController extends RiSpecificCriteriaController {
    constructor(dataService, rispecificcriteriadomain, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('rispecificcriteria', dataService, rispecificcriteriadomain, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.activate();
    }
    activate() {
        super.activate();
    }
}

export default RiSpecificCriteriaStateController;