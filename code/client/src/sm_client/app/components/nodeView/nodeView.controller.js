// LINT_TAG 114D6E38DB12F4CE3EB8E0A300452DC4B443EA2EE59266FD91974CB13CDD0875
'use strict';
import $log from 'hlog';

class NodeViewController{
	constructor($stateParams, $state, $q,$scope){
		this.name = 'nodeView';
    }

    nodeViewConfig(data, state, reload){ 
        if($('#chart-container').is(':empty') || reload){
            if(reload){
                $('#chart-container').empty();
            }
           $('#chart-container').orgchart({
                'data' : data,
                'nodeTitle': 'description',
                //'visibleLevel': 2,
                'pan': true,
                'zoom': true,
                'nodeId': 'ncsn'
              });
        }
        $('#chart-container').find('.node').on('click', function () {
            if(this.id){
                    let params = {
                        "ncsn": this.id
                    }
                    state.go('app.nonconformance.ncidentification', params);
                }
          });


    }

}

export default NodeViewController;
