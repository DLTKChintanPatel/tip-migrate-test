// LINT_TAG A037F45A67771FEBD3DAEFD57ECB1515EE1DB52654C0B18B6ABD05D2E51B71FA
'use strict';
import $log from 'hlog';
import NcEscalationController from './ncEscalation.controller';

class NcEscalationStateController extends NcEscalationController{
      constructor(dataService, ncescalationdomain,ncescalationservice, $state, $stateParams, $q, $scope, $timeout){
        super('ncEscalation', dataService, ncescalationdomain,ncescalationservice, $state, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.activate();
    }   
    activate() {
        super.activate();        
    }    
}

export default NcEscalationStateController;