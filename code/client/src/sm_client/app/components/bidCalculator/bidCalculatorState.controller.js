/*'use strict';
import $log from 'hlog';
import BidCalculatorController from './bidCalculator.controller';

//This controller is used by the bidCalculator directive.  It just passes the name to BidCalculatorController
//Place any required functionality for BidCalculator state in BidCalculatorController, not here. 
class BidCalculatorStateController extends BidCalculatorController{
      constructor(dataService, bidcalculatordomain, $state, $stateParams, $q, $scope){
        super('bidCalculator', dataService, bidcalculatordomain, $state, $stateParams, $q, $scope);
        this.scope = $scope;
        this.activate();
    }   
    activate() {      
        super.activate();        
    }    
}

export default BidCalculatorStateController;
*/