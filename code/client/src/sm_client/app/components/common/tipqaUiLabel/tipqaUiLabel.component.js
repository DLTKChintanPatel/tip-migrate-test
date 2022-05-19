// LINT_TAG 1AEDB6829EFD291C0632B05F5969B98E0F6572ACC14EAAC33E508C70F87FB92
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import template from './tipqaUiLabel.html-modified.js';
import controller from './tipqaUiLabel.controller';

let tipqaUiLabelComponent = function () {
    return {
        template,
        controller,
        "restrict":     'E',
        "controllerAs": 'vm',
        "scope":        {
            "element":                 "=",
            "lang":                    "=",
            "parentSelector":          "@",
            "siblingSelectorToNegate": "@",
            "extraSpace":              "@",
            "alternateLabelId":        "=",
            "fontClass":               "@"
        },
        "bindToController": true
    };
};

export default tipqaUiLabelComponent;
