// LINT_TAG 6584A4594BC11CB36F1A0347D0FFF80BFC94DD2BC4327F65247D67BDAD22167C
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