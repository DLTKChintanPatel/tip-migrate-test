// LINT_TAG 97C3E352136D9AB0C977ECD2A8F2C964964166FB6F63EDD1806AC86106F727AF
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import 'angular-ui-sortable';
import template from './helpForm.html!text';
import controller from './helpForm.controller';

let helpFormComponent = function() {
    return {
        template,
        controller,
        "restrict":     'E',
        "controllerAs": 'vm',
        "scope":        {
            "lang":      '=',
            "fieldname": '=',
            "pagescope": '=',
            "id":        '='
        },
        "bindToController": true
    };
};

export default helpFormComponent;