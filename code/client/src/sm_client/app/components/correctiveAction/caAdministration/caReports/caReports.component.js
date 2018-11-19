// LINT_TAG EDB71DD0BF01F3646404840F3F4D595FAE25AAD3E8972C122F67FB7B0C10B3B4
'use strict';
import template from './caReports.html!text';
import controller from './caReportsState.controller';

let caReportsComponent = function(){
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default caReportsComponent;
