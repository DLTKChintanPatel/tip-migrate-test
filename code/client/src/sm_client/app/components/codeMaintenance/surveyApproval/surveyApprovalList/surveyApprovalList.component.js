// LINT_TAG 8497CDA54B5E735E907D7C18E4D34F2602672BAD0F221254BDCF2109F0C68724
'use strict';
import template from './surveyApprovalList.html-modified.js';
import controller from './surveyApprovalList.controller';

let surveyApprovalListComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default surveyApprovalListComponent;
