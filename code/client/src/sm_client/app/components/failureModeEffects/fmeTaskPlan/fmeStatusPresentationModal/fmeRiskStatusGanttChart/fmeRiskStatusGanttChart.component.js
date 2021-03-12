// LINT_TAG 8414D0F6AFE3012E8FE13B8C9AC1EFA67F8E8EF650355AEB2004874929A42184
'use strict';
import template from './fmeRiskStatusGanttChart.html!text';
import controller from './fmeRiskStatusGanttChart.controller';

let fmeRiskStatusGanttChartComponent = function () {
    return {
        template,
        controller,
        "restrict":     'E',
        "controllerAs": 'vm',
        "scope":        {
            "lang": "<"
        },
        "bindToController": true
    };
};

export default fmeRiskStatusGanttChartComponent;