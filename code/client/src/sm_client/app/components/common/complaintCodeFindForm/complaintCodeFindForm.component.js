// LINT_TAG 753E3301B70DF1072A414FA367848723FEA2FC038A900027B74210D8B273A3BA
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import 'angular-ui-sortable';
import template from './complaintCodeFindForm.html-modified.js';
import controller from './complaintCodeFindForm.controller';

let complaintCodeFindFormComponent = function () {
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

export default complaintCodeFindFormComponent;
