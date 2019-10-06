// LINT_TAG 7ED0DBC090F94ECAF5B25CC334B2372933D174B12EB6A95AD6F8BF2F2F695C92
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
                parentScope.setSelectedChartNodePartNumber(this.outerText.split("\n")[0].slice(5));
            }
        });
    }
}

export default NodeViewController;
