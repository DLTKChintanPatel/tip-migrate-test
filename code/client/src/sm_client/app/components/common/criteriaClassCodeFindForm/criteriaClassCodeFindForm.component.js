// LINT_TAG AB0C8601AF7469B64D1F83AD7F2705B8F683A122728D4B672DF2CE30BBE76D35
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import 'angular-ui-sortable';
import template from './criteriaClassCodeFindForm.html-modified.js';
import controller from './criteriaClassCodeFindForm.controller';

let criteriaClassCodeFindFormComponent = function() {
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

export default criteriaClassCodeFindFormComponent;
