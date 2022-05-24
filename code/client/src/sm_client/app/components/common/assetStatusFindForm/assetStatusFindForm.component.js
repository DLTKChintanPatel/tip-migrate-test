// LINT_TAG 6151F683E806EBB6FE1B4BA65024EAEAD32C5A5D0867344E816816AB9EB7FDC4
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import 'angular-ui-sortable';
import template from './assetStatusFindForm.html-modified.js';
import controller from './assetStatusFindForm.controller';

let assetStatusFindFormComponent = function() {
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

export default assetStatusFindFormComponent;
