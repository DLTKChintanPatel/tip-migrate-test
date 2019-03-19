// LINT_TAG 188498ACA945098A534695CF913ADC65ABD284D4D97DAB260B105B598BA9FEE5
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import amPassFailCodeFormComponent from './amPassFailCodeForm.component';

import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import amPassFailCodeFormService from './amPassFailCodeForm.svc';

import 'angular-ui-sortable';

let amPassFailCodeForm = angular.module('ampassfailcodeform', [
    'ui.router', 'ui.bootstrap', 'dx', 'ngSanitize', 'app.common', 'ui.sortable'
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.ampassfailcode.ampassfailcodeform', {
                "url": '/ampassfailcodeform',
                "template": '<ampassfailcodeform></ampassfailcodeform>',
                "params": {
                    isNew: null
                }
            });
    })
    .directive('ampassfailcodeform', amPassFailCodeFormComponent)
    .factory('amPassFailCodeFormService', amPassFailCodeFormService.factory);
export default amPassFailCodeForm;