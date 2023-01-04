// LINT_TAG 312A486DCA70DAC34214821D69E655EF64495C5A5483811529C3748567706C67
'use strict';
import template from './programToNotificationRelation.html-modified.js';
import controller from './programToNotificationRelationState.controller';

let programToNotificationRelationComponent = function(){
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default programToNotificationRelationComponent;