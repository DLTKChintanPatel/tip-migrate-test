// LINT_TAG 3188781A57B012116A7E593B70A8E3A4B1AE107AE5A9622B30AA2F5D3BA8D5F3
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
