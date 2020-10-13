// LINT_TAG 60DEF7479067A0778E27C75B81CC9D7F7329D1EAE3002603E7C2895DEE6743B2
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import 'angular-ui-sortable';
import template from './queryBuilder.html!text';
import controller from './queryBuilder.controller';

let queryBuilderComponent = function() {
    return {
        template,
        controller,
        "restrict":     'E',
        "controllerAs": 'vm',
        "scope":        {
            'lang':         '=',
            'pagescope':    '=',
            'queryType':    '=',
            'accessName':   '=',
            'useDefault':   '=',
            'loadFunction': '='
        },
        "bindToController": true
    };
};

export default queryBuilderComponent;
