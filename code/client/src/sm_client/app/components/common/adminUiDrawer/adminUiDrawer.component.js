// LINT_TAG 4E4A3BCE41F23A47454D47FBD6F580B10F65439B4581ED04A481FE29EB7BFAB3
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import 'angular-ui-sortable';
import template from './adminUiDrawer.html-modified.js';
import controller from './adminUiDrawer.controller';

let adminUiComponent = function() {
    return {
        template,
        controller,
        "restrict":     'E',
        "controllerAs": 'vm',
        "scope":        {
            'sortableObptions': '=',
            'elementsArray':    "=",
            'lang':             "=",
            'isVisible':        "=",
            'onHandleClicked':  "&",
            'pagescope':        "="
        },
        "bindToController": true
    };
};

export default adminUiComponent;
