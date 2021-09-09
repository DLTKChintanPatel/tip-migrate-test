// LINT_TAG C2F455526AD212A6FB0F209150C7D686DBAE1C830E5D40132911F4C1BD7FA1CB
'use strict';
import template from './apqRiskStatusGanttChart.html!text';
import controller from './apqRiskStatusGanttChart.controller';

let apqRiskStatusGanttChartComponent = function () {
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

export default apqRiskStatusGanttChartComponent;