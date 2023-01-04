// LINT_TAG E33D731EE8B9DCDFD33321DA1DD4B1899F8DFDE86FA3851118D47BE44F8237D
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import 'angular-ui-sortable';
import template from './operationUpdateForm.html-modified.js';
import controller from './operationUpdateForm.controller';

let operationUpdateFormComponent = function () {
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

export default operationUpdateFormComponent;