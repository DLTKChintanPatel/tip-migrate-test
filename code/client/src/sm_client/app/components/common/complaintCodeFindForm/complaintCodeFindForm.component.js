// LINT_TAG 5AA1E77B57DF02604215EC5A0C16E6D365070604F9A091B15493E007E92C8DD9
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import 'angular-ui-sortable';
import template from './complaintCodeFindForm.html!text';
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
