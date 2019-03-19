// LINT_TAG 59831740C8CA86E97900AFF0F60D51AED5A14B895DC18E525CFBC75190FC9D76
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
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
                "url": '/ampassfailcodelist',
                "template": '<ampassfailcodelist></ampassfailcodelist>'
            });
    })
    .directive('ampassfailcodelist', amPassFailCodeListComponent)
    .factory('amPassFailCodeListService', amPassFailCodeListService.factory);
export default amPassFailCodeList;