// LINT_TAG 2CE4AAC230A66EE0FA6B1E81E3678B2825919C63063CB4587B73F697030E0BBA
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