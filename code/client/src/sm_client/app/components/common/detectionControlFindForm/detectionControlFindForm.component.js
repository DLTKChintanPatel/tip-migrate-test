// LINT_TAG C697F3D14B9CB4E733489B02B3809C84C16285DAC9C7923BC55975F51D23EDD
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import 'angular-ui-sortable';
import template from './detectionControlFindForm.html-modified.js';
import controller from './detectionControlFindForm.controller';

let detectionControlFindFormComponent = function() {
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

export default detectionControlFindFormComponent;