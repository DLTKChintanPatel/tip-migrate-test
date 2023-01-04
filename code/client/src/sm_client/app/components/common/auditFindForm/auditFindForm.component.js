// LINT_TAG C2F2BE8AE48A08568511D47131198A6825169DDF8A20072EF99AE016FAA8BF77
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import 'angular-ui-sortable';
import template from './auditFindForm.html-modified.js';
import controller from './auditFindForm.controller';

let auditFindFormComponent = function () {
    return {
        template,
        controller,
        restrict: 'E',
        controllerAs: 'vm',
        scope: {
            lang: '=',
            fieldname: '=',
            pagescope: '=',

        },
        bindToController: true
    };
};

export default auditFindFormComponent;
