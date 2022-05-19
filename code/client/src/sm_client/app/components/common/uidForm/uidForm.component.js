// LINT_TAG 1BBFB7CD88E78ADE019C28310DA1D85834270DF8C6A3F091D72546EABF1CEDC0
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import 'angular-ui-sortable';
import template from './uidForm.html-modified.js';
import controller from './uidForm.controller';

let uidFormComponent = function() {
    return {
        template,
        controller,
        "restrict":     'E',
        "controllerAs": 'vm',
        "scope":        {
            "lang":      '=',
            "pagescope": '=',

        },
        "bindToController": true
    };
};

export default uidFormComponent;