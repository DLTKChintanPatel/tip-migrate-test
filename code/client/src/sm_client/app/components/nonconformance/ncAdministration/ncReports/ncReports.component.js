// LINT_TAG 66E317637855AF16E8ED2A6B49F30133C93B93CC488C73C93590671F4624D2D9
'use strict';
import template from './ncReports.html-modified.js';
import controller from './ncReportsState.controller';

let ncReportsComponent = function(){
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default ncReportsComponent;