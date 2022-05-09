// LINT_TAG 8596BDAACC2EFD94C71AC690288A5296805870CE11CFF73B6002D21D7C969E59
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import amPassFailCodeFormComponent from './amPassFailCodeForm.component';

import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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