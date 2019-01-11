// LINT_TAG CB66041DE20665636024F3D897B01A13AF0C0AD01A5067D457BDAC998F1C180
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