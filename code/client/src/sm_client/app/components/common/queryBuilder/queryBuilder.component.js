// LINT_TAG 5C0D775655E35BD7488828115EFF82F5C697FF1EB8FA122125DED7643762795A
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import 'angular-ui-sortable';
import template from './queryBuilder.html-modified.js';
import controller from './queryBuilder.controller';

let queryBuilderComponent = function() {
    return {
        template,
        controller,
        "restrict":     'E',
        "controllerAs": 'vm',
        "scope":        {
            'lang':          '=',
            'pagescope':     '=',
            'queryType':     '=',
            'accessName':    '=',
            'useDefault':    '=',
            'loadFunction':  '=',
            'clearFunction': '='
        },
        "bindToController": true
    };
};

export default queryBuilderComponent;
