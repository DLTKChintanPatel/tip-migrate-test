// LINT_TAG 469000C5F6D7BF834966736E893F7FAF2A78A91868CBFAAA06C627D21070D6B
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import 'angular-ui-sortable';
import template from './taskPlanTemplateFindForm.html-modified.js';
import controller from './taskPlanTemplateFindForm.controller';

let taskPlanTemplateFindFormComponent = function() {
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

export default taskPlanTemplateFindFormComponent;
