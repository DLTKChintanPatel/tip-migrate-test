// LINT_TAG 921606E276C8E54B5283E7AF37B0717EA479DD9ACC6F7AE259AC4998A9E891FE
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
        $('#chart-container').find('.nc-icon').on('click', function (e) {
            console.log("elem Nc", e);
            let nodeText = e.target.parentElement.parentElement.innerHTML.replace('<i class="fa fa-users symbol"></i>', "");
            nodeText = nodeText.replace(/<\/?[^>]+(>|$)/g, "");
            if (parentScope) {
                parentScope.moveToRelatedScreen(nodeText, "NC");
            }
            e.stopPropagation();
        });
        $('#chart-container').find('.ri-icon').on('click', function (e) {
            console.log("elem Ri", e);
            let nodeText = e.target.parentElement.parentElement.innerHTML.replace('<i class="fa fa-users symbol"></i>', "");
            nodeText = nodeText.replace(/<\/?[^>]+(>|$)/g, "");
            if (parentScope) {
                parentScope.moveToRelatedScreen(nodeText, "RI");
            }
            e.stopPropagation();
        });
        // $('#chart-container').find('.ti-icon').on('click', function (e) {
        //     console.log("elem Ti", e);
        //     let nodeText = e.target.parentElement.parentElement.innerHTML.replace('<i class="fa fa-users symbol"></i>', "");
        //     nodeText = nodeText.replace(/<\/?[^>]+(>|$)/g, "");
        //     if (parentScope) {
        //         parentScope.moveToRelatedScreen(nodeText, "TI");
        //     }
        //     e.stopPropagation();
        // });
        $('#chart-container').find('.ip-icon').on('click', function (e) {
            console.log("elem IP", e);
            let nodeText = e.target.parentElement.parentElement.innerHTML.replace('<i class="fa fa-users symbol"></i>', "");
            nodeText = nodeText.replace(/<\/?[^>]+(>|$)/g, "");
            if (parentScope) {
                parentScope.moveToRelatedScreen(nodeText, "IP");
            }
            e.stopPropagation();
        });
        $('#chart-container').find('.node').on('click', function () {
            if (this.id) {
                let params = {
                    "ncsn":          this.id,
                    "stateToReturn": state.current.name
                };
                state.go('app.nonconformance.ncidentification', params);
            }
            if (parentScope) {
                let partNumber = null;
                let texts = this.outerText.split("\n");
                texts.forEach(text => {
                    if (text.startsWith('P/N')) {
                        partNumber = text.slice(5);
                    }
                });
                parentScope.setCurrentSelectedFromChartView(partNumber);
            }
        });
    }
}

export default NodeViewController;
