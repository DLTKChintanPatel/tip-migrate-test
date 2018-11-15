// LINT_TAG 1E3F22870EDCCFA93FC52C7B07422A7EEF1E140084F3D4FF8B4C219DCB2D5334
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