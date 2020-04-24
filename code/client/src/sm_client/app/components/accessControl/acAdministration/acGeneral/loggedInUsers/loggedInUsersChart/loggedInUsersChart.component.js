'use strict';

import template from './loggedInUsersChart.html!text';
import controller from './loggedInUsersChart.controller';

let loggedInUsersChartComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default loggedInUsersChartComponent;