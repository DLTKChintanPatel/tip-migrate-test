// LINT_TAG F2CDF635BDAD8DA19087D10036CD23D576B7468394A2D2BAF71C32B279D787DF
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