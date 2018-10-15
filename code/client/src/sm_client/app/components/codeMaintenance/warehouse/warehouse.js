// LINT_TAG 11FA62A9D36DB0184AD53D24D5502A444273151CAE415A2BAC8E22A59C510558
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import warehouseComponent from './warehouse.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import warehouseQuery from './warehouseQuery/warehouseQuery';
import warehouseList from './warehouseList/warehouseList';
import warehouseFormView from './warehouseFormView/warehouseFormView';
import warehousePartNumber from './warehousePartNumber/warehousePartNumber';
import warehouseService from './warehouse.svc';
import warehouseDomain from './warehouse.domain';

import 'angular-ui-sortable';
let warehouse = angular.module('warehouse', [
        'ui.router',
        'ui.bootstrap',
        warehouseQuery.name,
        warehouseList.name,
        warehouseFormView.name,
        warehousePartNumber.name
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.warehouse', {
                abstract: true,
                url: '/warehouse',
                template: '<warehouse></warehouse>'
            });
    })
    .directive('warehouse', warehouseComponent)
    .factory('warehouseDomain', warehouseDomain.factory)
    .factory('warehouseService', warehouseService.factory)
export default warehouse;
