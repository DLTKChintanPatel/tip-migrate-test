// LINT_TAG B9AFEE2F31A0FB795AA5BD71610347D89D9C4ACD37CDC8C8096F9E686B5FB2FF
'use strict';
import $log from 'hlog';
import AmCommonCriteriaController from './amCommonCriteria.controller';

class AmCommonCriteriaStateController extends AmCommonCriteriaController {
    constructor ( dataService, amcommoncriteriadomain, amCommonCriteriaService, $state, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService ) {
        super( 'amcommoncriteria', dataService, amcommoncriteriadomain, amCommonCriteriaService, $state, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService );
        this.scope = $scope;
        this.activate();
    }
    activate () {
        $log.info( "AmCommonCriteriaStateController activate" );
        super.activate();
    }
}

export default AmCommonCriteriaStateController;