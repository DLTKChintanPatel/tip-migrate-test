// LINT_TAG 8EE5C0D59AC3A95905BB82915F73C984FBFC8D94130159472FB645CDB7A248FD
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import amPassFailCodeListComponent from './amPassFailCodeList.component';
import amPassFailCodeListService from './amPassFailCodeList.svc';

import 'angular-ui-sortable';

let amPassFailCodeList = angular.module('ampassfailcodelist', [
    'ui.router', 'ui.bootstrap', 'dx', 'ngSanitize', 'app.common', 'ui.sortable'
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.ampassfailcode.ampassfailcodelist', {
                "url":      '/ampassfailcodelist',
                "template": '<ampassfailcodelist></ampassfailcodelist>'
            });
    })
    .directive('ampassfailcodelist', amPassFailCodeListComponent)
    .factory('amPassFailCodeListService', amPassFailCodeListService.factory);
export default amPassFailCodeList;