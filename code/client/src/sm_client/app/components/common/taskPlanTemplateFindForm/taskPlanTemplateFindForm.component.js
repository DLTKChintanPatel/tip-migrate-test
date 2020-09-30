// LINT_TAG 9FDD86676E655971E7924C6886F2839A44EF2FFFA11400C826E548F8D2423F87
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import 'angular-ui-sortable';
import template from './taskPlanTemplateFindForm.html!text';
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
