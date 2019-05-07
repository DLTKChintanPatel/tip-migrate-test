// LINT_TAG E6FB063C4F814BEECEC48311D860557920D927BEA64CDEC6F70D58A3FB62F622
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import 'angular-ui-sortable';
import template from './machineCodeFindForm.html!text';
import controller from './machineCodeFindForm.controller';

let machineCodeFindFormComponent = function() {
    return {
        template,
        controller,
        "restrict":     'E',
        "controllerAs": 'vm',
        "scope":        {
            "lang":      '=',
            "fieldname": '=',
            "pagescope": '=',

        },
        "bindToController": true
    };
};

export default machineCodeFindFormComponent;