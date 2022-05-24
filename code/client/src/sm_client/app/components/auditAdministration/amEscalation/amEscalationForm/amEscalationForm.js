// LINT_TAG FFCD5BC51BC8B12FE40898D7ECE44C95AC2F22C411704CB06AA745E8E66E20E4
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import amEscalationFormComponent from './amEscalationForm.component';

import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import loginIdFindForm from '../../../common/loginIdFindForm/loginIdFindForm';
import amEscalationFormService from './amEscalationForm.svc';

import 'angular-ui-sortable';

let amEscalationForm = angular.module('amescalationform', [
    'ui.router', 'ui.bootstrap', 'dx', 'ngSanitize', 'app.common', 'ui.sortable', 'loginidfindform'
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.amescalation.amescalationform', {
                "url": '/amescalationform',
                "template": '<amescalationform></amescalationform>',
                "params": {
                    isNew: null
                }
            });
    })
    .directive('amescalationform', amEscalationFormComponent)
    .factory('amEscalationFormService', amEscalationFormService.factory);
export default amEscalationForm;