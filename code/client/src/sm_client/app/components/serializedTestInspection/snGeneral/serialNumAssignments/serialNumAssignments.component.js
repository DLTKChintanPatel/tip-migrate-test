// LINT_TAG DADBCD629DF50E3E80CD09291CA49BAF03D5693498A74CA611E49AC5AD17186C
'use strict';
import template from './serialNumAssignments.html-modified.js';
import controller from './serialNumAssignmentsState.controller';

let serialNumAssignmentsComponent = function(){
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default serialNumAssignmentsComponent;
