// LINT_TAG A451869146E9D304F9FD8FD97266A9155F034D3479EF2958BBA7E259A9BE77E7
'use strict';
import $log from 'hlog';
import IpDefaultCriteriaController from './ipDefaultCriteria.controller';

//This controller is used by the ipDefaultCriteria directive.  It just passes the name to ipDefaultCriteriaController
//Place any required functionality for ipDefaultCriteria state in documentViewerController, not here. 
class IpDefaultCriteriaStateController extends IpDefaultCriteriaController {
    constructor(dataService, ipdefaultcriteriadomain, ipdefaultcriteriaservice, $state, $stateParams, $q, $scope, $timeout) {
        super('ipdefaultcriteria', dataService, ipdefaultcriteriadomain, ipdefaultcriteriaservice, $state, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.activate();
    }
    activate() {
        super.activate();
    }
}

export default IpDefaultCriteriaStateController;