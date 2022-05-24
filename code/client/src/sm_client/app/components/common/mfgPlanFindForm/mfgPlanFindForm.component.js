// LINT_TAG B028F0D426ACBF84CEAEAE70F1070A66E2B4F92BFC776FC12EA1534D9EF214F8
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import 'angular-ui-sortable';
import template from './mfgPlanFindForm.html-modified.js';
import controller from './mfgPlanFindForm.controller';

let mfgPlanFindFormComponent = function() {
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

export default mfgPlanFindFormComponent;
