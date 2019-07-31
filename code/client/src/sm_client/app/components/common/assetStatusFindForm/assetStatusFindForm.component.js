// LINT_TAG FBBB54214F1F6DEA0E8613B6B04E9EB3CBCA08931212D8EEA37C5025F0D50A37
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import 'angular-ui-sortable';
import template from './assetStatusFindForm.html!text';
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
