// LINT_TAG 705B7B2ED730F99C2BC8D3F73DB34FD328AFCAD62051D873AD2823E069A42989
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import 'angular-ui-sortable';
import template from './complaintFindForm.html!text';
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
