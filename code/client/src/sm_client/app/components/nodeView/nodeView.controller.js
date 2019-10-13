// LINT_TAG C2D6695D74695E55F239791091477429E147F5D4458FA50FCE3297287C87DB7A
'use strict';
import $log from 'hlog';

class NodeViewController {
    constructor($stateParams, $state, $q, $scope) {
        this.name = 'nodeView';
    }

    nodeViewConfig(data, state, reload, parentScope) {
        if ($('#chart-container').is(':empty') || reload) {
            if (reload) {
                $('#chart-container').empty();
            }
            $('#chart-container').orgchart({
                'data':      data,
                'nodeTitle': 'description',
                //'visibleLevel': 2,
                'pan':       true,
                'zoom':      true,
                'nodeId':    'ncsn'
            });
        }
        $('#chart-container').find('.node').on('click', function () {
            if (this.id) {
                let params = {
                    "ncsn": this.id
                };
                state.go('app.nonconformance.ncidentification', params);
            }
            if (parentScope) {
                parentScope.setCurrentSelectedFromChartView(this.outerText.split("\n")[0].slice(5));
            }
        });
    }
}

export default NodeViewController;
