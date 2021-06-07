// LINT_TAG 499E219C9C2FBCA1A35B161DEE44396A5A5ED8FE22553639CB735CC82A0E7962
'use strict';
import $log from 'hlog';
import AmSpecificCriteriaController from './amSpecificCriteria.controller';

class AmSpecificCriteriaStateController extends AmSpecificCriteriaController {
    constructor ( dataService, amspecificcriteriadomain, amSpecificCriteriaService, $state, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService ) {
        super( 'amspecificcriteria', dataService, amspecificcriteriadomain, amSpecificCriteriaService, $state, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService );
        this.scope = $scope;
        this.activate();
    }
    activate () {
        $log.info( "AmSpecificCriteriaStateController activate" );
        super.activate();
    }
}

export default AmSpecificCriteriaStateController;