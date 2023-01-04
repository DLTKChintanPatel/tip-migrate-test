// LINT_TAG 340CB98A1D611BA5F735C2663E3D1A094B03DCEEA72522C01B716E6F4BA0016B
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import 'angular-ui-sortable';
import template from './preventionControlFindForm.html-modified.js';
import controller from './preventionControlFindForm.controller';

let preventionControlFindFormComponent = function() {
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

export default preventionControlFindFormComponent;