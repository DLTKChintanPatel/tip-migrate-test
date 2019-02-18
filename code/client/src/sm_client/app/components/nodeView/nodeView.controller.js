// LINT_TAG D1A9F0332D6A72B78ACA0DE1747BF540CFB0E3AD01E34336024B80073F24945E
'use strict';
import $log from 'hlog';

class NodeViewController{
	constructor($stateParams, $state, $q,$scope){
		this.name = 'nodeView';
    }

    nodeViewConfig(data, reload){ 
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
                'nodeId': 'ncnumber'
              });
        }
        // $('#chart-container').find('.node').on('click', function () {
        //     if(this.id){
        //             let params = {
        //                 "ncsn": this.id
        //             }
        //             $state.go('app.nonconformance.ncidentification', params);
        //         }
        //   });


    }

}

export default NodeViewController;
