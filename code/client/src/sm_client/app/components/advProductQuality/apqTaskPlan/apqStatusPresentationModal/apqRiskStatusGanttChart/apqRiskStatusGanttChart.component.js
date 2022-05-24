// LINT_TAG 4C4CFA0839F9F3FBAC178B529AEB26D1EF0058767B29B962A2E0C80FD8A39D4B
'use strict';
import template from './apqRiskStatusGanttChart.html-modified.js';
import controller from './apqRiskStatusGanttChart.controller';

let apqRiskStatusGanttChartComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {
            "lang": "<"
        },
        "bindToController": true
    };
};

export default apqRiskStatusGanttChartComponent;