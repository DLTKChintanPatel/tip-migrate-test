// LINT_TAG 48A41500C45D2B4430F00334509594D69045200ADEAD5490B4F8B571F60B74E8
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
