// LINT_TAG AAF7D190F612B5DD3E0E55B37F0E864D0182205F871D01345C76F26AE97B4805
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import 'angular-ui-sortable';
import template from './tipqaUi.html-modified.js';
import controller from './tipqaUi.controller';

let tipqaUiComponent = function() {
    return {
        template,
        controller,
        "restrict":     'E',
        "controllerAs": 'vm',
        "scope":        {
            "element":   "=",
            "lang":      "=",
            "pagescope": "="
        },
        "bindToController": true
    };
};

export default tipqaUiComponent;
