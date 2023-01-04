// LINT_TAG AD508DE691FF9DFDB91A59EEF68503DB38D5B3793FFB4162039C61577EB2E439
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import 'angular-ui-sortable';
import template from './complaintFindForm.html-modified.js';
import controller from './complaintFindForm.controller';

let complaintFindFormComponent = function () {
    return {
        template,
        controller,
        restrict: 'E',
        controllerAs: 'vm',
        scope: {
            lang: '=',
            fieldname: '=',
            pagescope: '='
        },
        bindToController: true
    };
};

export default complaintFindFormComponent;
