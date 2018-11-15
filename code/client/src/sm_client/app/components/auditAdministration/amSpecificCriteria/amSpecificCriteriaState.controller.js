// LINT_TAG 407B23E4155773259572B173208B8146E1CF056C76B6993E143158ACB9B4B9E3
'use strict';
import $log from 'hlog';
import AmSpecificCriteriaController from './amSpecificCriteria.controller';

class AmSpecificCriteriaStateController extends AmSpecificCriteriaController {
    constructor ( dataService, amspecificcriteriadomain, amSpecificCriteriaService, $state, $stateParams, $q, $scope, $location, $timeout ) {
        super( 'amspecificcriteria', dataService, amspecificcriteriadomain, amSpecificCriteriaService, $state, $stateParams, $q, $scope, $location, $timeout );
        this.scope = $scope;
        this.activate();
    }
    activate () {
        $log.info( "AmSpecificCriteriaStateController activate" );
        super.activate();
    }
}

export default AmSpecificCriteriaStateController;