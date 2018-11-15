// LINT_TAG 76DF400002BD96057BB4F177354CC37F5BA22C14965A45A570465F7974D32C6C
'use strict';
import $log from 'hlog';
import AmCommonCriteriaController from './amCommonCriteria.controller';

class AmCommonCriteriaStateController extends AmCommonCriteriaController {
    constructor ( dataService, amcommoncriteriadomain, amCommonCriteriaService, $state, $stateParams, $q, $scope, $location, $timeout ) {
        super( 'amcommoncriteria', dataService, amcommoncriteriadomain, amCommonCriteriaService, $state, $stateParams, $q, $scope, $location, $timeout );
        this.scope = $scope;
        this.activate();
    }
    activate () {
        $log.info( "AmCommonCriteriaStateController activate" );
        super.activate();
    }
}

export default AmCommonCriteriaStateController;