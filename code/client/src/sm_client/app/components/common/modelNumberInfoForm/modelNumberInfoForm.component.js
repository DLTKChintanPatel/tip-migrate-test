// LINT_TAG EFCEF7ADB8E7F8E7CEE27366F8DAA3DAA33DF4832389D96F98CE8F22C6C9AFE7
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import 'angular-ui-sortable';
import template from './modelNumberInfoForm.html-modified.js';
import controller from './modelNumberInfoForm.controller';

let modelNumberInfoFormComponent = function() {
    return {
        template,
        controller,
        "restrict":     'E',
        "controllerAs": 'vm',
        "scope":        {
            "lang": '='
        },
        "bindToController": true
    };
};

export default modelNumberInfoFormComponent;