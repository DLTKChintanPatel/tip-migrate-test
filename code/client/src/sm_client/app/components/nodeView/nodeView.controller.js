'use strict';
import $log from 'hlog';

class NodeViewController{
	constructor($stateParams, $state, $q,$scope){
		this.name = 'nodeView';
    }

    nodeViewConfig(data){ 
        if($('#chart-container').is(':empty')){
           $('#chart-container').orgchart({
                'data' : data,
                'nodeTitle': 'description',
                //'visibleLevel': 2,
                'pan': true,
                'zoom': true
              });
        } 
    }

}

export default NodeViewController;
