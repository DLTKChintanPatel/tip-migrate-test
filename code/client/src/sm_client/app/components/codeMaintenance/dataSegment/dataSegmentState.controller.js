// LINT_TAG CABE71056BAF6D10E70841453B808BC37738D51A9A9F5E2D6C55F9B063997D31
'use strict';
import $log from 'hlog';
import DataSegmentController from './DataSegment.controller';

class DataSegmentStateController extends DataSegmentController{
      constructor(dataService, datasegmentdomain, datasegmentservice, $state, $stateParams, $q, $scope, $timeout){
        super('datasegment', dataService, datasegmentdomain, datasegmentservice, $state, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.activate();
    }   
    activate() {      
        super.activate();        
    }    
}

export default DataSegmentStateController;