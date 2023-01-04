// LINT_TAG 937463B7C49FB3D7F7FD12A8FE314307C5908A35D53B95728DE0E98ADB7DD1B6
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import 'angular-ui-sortable';
import template from './personnelIdFindForm.html-modified.js';
import controller from './personnelIdFindForm.controller';

let personnelIdFindFormComponent = function() {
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

export default personnelIdFindFormComponent;
