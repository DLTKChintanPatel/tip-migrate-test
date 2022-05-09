// LINT_TAG 4D68A5A1683358A8926BE3178206364FB4E39721B208E1865A8BA5DCFDE29BC
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import amPassFailCodeQueryComponent from './amPassFailCodeQuery.component';
import amPassFailCodeQueryService from './amPassFailCodeQuery.svc';

import 'angular-ui-sortable';

let amPassFailCodeQuery = angular.module('ampassfailcodequery', [
    'ui.router', 'ui.bootstrap', 'dx', 'ngSanitize', 'app.common', 'ui.sortable'
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.ampassfailcode.ampassfailcodequery', {
                "url":      '/ampassfailcodequery',
                "template": '<ampassfailcodequery></ampassfailcodequery>'
            });
    })
    .directive('ampassfailcodequery', amPassFailCodeQueryComponent)
    .factory('amPassFailCodeQueryService', amPassFailCodeQueryService.factory);
export default amPassFailCodeQuery;