// LINT_TAG 79E54D22929CE7CABBAA7A30677045E36475B91DEF5AD61F8CDF8524D9C4BACB
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import 'angular-ui-sortable';
import template from './dmDocumentFindForm.html-modified.js';
import controller from './dmDocumentFindForm.controller';

let dmDocumentFindFormComponent = function() {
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

export default dmDocumentFindFormComponent;