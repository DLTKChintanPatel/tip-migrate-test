'use strict';

import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import 'angular-ui-sortable';
import tcmWorkOrderListComponent from './tcmWorkOrderList.component';

let tcmWorkOrderList = angular.module('tcmWorkOrderList', [
    'ui.router',
    'ui.bootstrap', 'dx', 'ngSanitize', 'ui.sortable'
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.tcmworkorder.tcmworkorderlist', {
                url: '/tcmworkorderlist',
                abstract: false,
                template: '<tcmworkorderlist></tcmworkorderlist>'
            });
    })
    .directive('tcmworkorderlist', tcmWorkOrderListComponent)

export default tcmWorkOrderList;