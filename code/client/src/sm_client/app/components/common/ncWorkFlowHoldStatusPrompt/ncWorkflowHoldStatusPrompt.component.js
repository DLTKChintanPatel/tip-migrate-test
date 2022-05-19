// LINT_TAG E22DEBD2804D739BB49DCEF8D9D0F7F89D77BE6ABE725EE6E8BF44464E19FF89
'use strict';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import 'angular-ui-sortable';
import template from './ncWorkflowHoldStatusPrompt.html-modified.js';
import controller from './ncWorkflowHoldStatusPrompt.controller';

let ncWorkflowHoldStatusPromptComponent = function() {
    return {
        template,
        controller,
        "restrict":     'E',
        "controllerAs": 'vm',
        "scope":        {
            "lang":      '=',
            "fieldname": '=',
            "pagescope": '='
        },
        "bindToController": true
    };
};

export default ncWorkflowHoldStatusPromptComponent;
