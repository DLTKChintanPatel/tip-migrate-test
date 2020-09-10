// LINT_TAG 94C04A030A50E85533AC1132A2870E907CAAE86EEA08E8B28717CEC763DAFF09
'use strict';
import $log from 'hlog';
import IpCommonCriteriaController from './ipCommonCriteria.controller';

class IpCommonCriteriaStateController extends IpCommonCriteriaController {
    constructor ( dataService, ipcommoncriteriadomain, ipCommonCriteriaService, $state, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService ) {
        super( 'ipcommoncriteria', dataService, ipcommoncriteriadomain, ipCommonCriteriaService, $state, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService );
        this.scope = $scope;
        this.activate();
    }
    activate () {
        $log.info( "IpCommonCriteriaStateController activate" );
        super.activate();
    }
}

export default IpCommonCriteriaStateController;