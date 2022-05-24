// LINT_TAG C5BDB5C3F35F44160C70984010DACDC843394889E0FBFA0D576FF6842CD29F16
'use strict';
import template from './riSpecificCriteriaDetails.html-modified.js';
import controller from './riSpecificCriteriaDetails.controller';

let riSpecificCriteriaDetailComponent = function() {
    return {
        template,
        controller,
        "restrict":     'E',
        "controllerAs": 'vm',
        "scope":        {
            "onContentReady":	"&"
        },
        "bindToController": true
    };
};

export default riSpecificCriteriaDetailComponent;
